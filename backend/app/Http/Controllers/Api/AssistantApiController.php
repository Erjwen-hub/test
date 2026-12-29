<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use App\Models\Product;
use App\Models\StoreSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Http;

class AssistantApiController extends Controller
{
    public function status(): JsonResponse
    {
        $configured = $this->isLiveConfigured();

        return response()->json([
            'mode' => $configured ? 'live' : 'demo',
            'provider' => $configured ? $this->provider() : 'demo',
            'configured' => $configured,
        ]);
    }

    public function chat(Request $request): JsonResponse
    {
        $data = $request->validate([
            'message' => ['required', 'string', 'max:1000'],
            'language' => ['sometimes', 'in:ar,en'],
            'history' => ['sometimes', 'array', 'max:10'],
            'history.*.role' => ['required_with:history', 'in:user,assistant'],
            'history.*.content' => ['required_with:history', 'string', 'max:1500'],
        ]);

        $language = $data['language'] ?? 'ar';
        $message = trim($data['message']);
        $history = $data['history'] ?? [];

        $products = Product::query()
            ->with(['category', 'brand'])
            ->where('is_active', true)
            ->orderBy('selling_price')
            ->get();

        $analysis = $this->analyzeQuery($message, $products);
        $recommendations = $this->rankProducts($products, $analysis);
        $context = $this->storeContext();

        if ($this->isLiveConfigured()) {
            $liveReply = $this->callLiveProvider($message, $history, $language, $products, $recommendations, $context);
            if ($liveReply !== null) {
                return response()->json([
                    'reply' => $liveReply,
                    'mode' => 'live',
                    'provider' => $this->provider(),
                    'recommendations' => $this->serializeRecommendations($recommendations),
                ]);
            }
        }

        $demoReply = $this->buildDemoReply($message, $language, $products, $recommendations, $analysis, $context);

        return response()->json([
            'reply' => $demoReply,
            'mode' => 'demo',
            'provider' => 'demo',
            'recommendations' => $this->serializeRecommendations($recommendations),
        ]);
    }

    private function provider(): string
    {
        return strtolower((string) config('services.ai_assistant.provider', 'openai'));
    }

    private function isLiveConfigured(): bool
    {
        return filled(config('services.ai_assistant.api_key'));
    }

    private function storeContext(): array
    {
        $now = now();
        $activeCoupons = Coupon::query()
            ->where('is_active', true)
            ->where(fn ($q) => $q->whereNull('starts_at')->orWhere('starts_at', '<=', $now))
            ->where(fn ($q) => $q->whereNull('expires_at')->orWhere('expires_at', '>=', $now))
            ->orderBy('code')
            ->get(['code', 'type', 'value'])
            ->map(fn ($coupon) => [
                'code' => $coupon->code,
                'type' => $coupon->type,
                'value' => (float) $coupon->value,
            ])
            ->all();

        return [
            'tax_rate' => (float) (StoreSetting::where('key', 'tax_rate')->value('value') ?? 5),
            'bank_name' => StoreSetting::where('key', 'bank_name')->value('value') ?? 'بنك الكريمي',
            'bank_account_name' => StoreSetting::where('key', 'bank_account_name')->value('value') ?? 'Yemen Technology Store',
            'bank_iban' => StoreSetting::where('key', 'bank_iban')->value('value') ?? 'YE00 0000 0000 0000 0000 0000 0000',
            'active_coupons' => $activeCoupons,
        ];
    }

    private function normalizeText(string $text): string
    {
        $arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '٬', '،'];
        $latinDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '', ','];
        $normalized = str_replace($arabicDigits, $latinDigits, $text);
        $normalized = mb_strtolower($normalized);
        $normalized = str_replace(['أ', 'إ', 'آ'], 'ا', $normalized);
        $normalized = str_replace(['ة'], 'ه', $normalized);
        $normalized = str_replace(['ى'], 'ي', $normalized);

        return trim($normalized);
    }

    private function analyzeQuery(string $message, Collection $products): array
    {
        $text = $this->normalizeText($message);

        $category = null;
        if ($this->containsAny($text, ['هاتف', 'هواتف', 'جوال', 'جوالات', 'موبايل', 'تلفون', 'تليفون', 'ايفون', 'سامسونج', 'جالكسي', 'phone', 'phones', 'smartphone', 'iphone', 'samsung', 'galaxy', 'mobile'])) {
            $category = 'الهواتف';
        } elseif ($this->containsAny($text, ['لابتوب', 'لابتوبات', 'حاسوب', 'حواسيب', 'كمبيوتر', 'ماك', 'ماكبوك', 'ديل', 'لينوفو', 'laptop', 'laptops', 'computer', 'computers', 'macbook', 'dell', 'lenovo', 'xps', 'thinkbook'])) {
            $category = 'الحواسيب واللابتوبات';
        } elseif ($this->containsAny($text, ['سماعه', 'سماعات', 'صوت', 'عزل', 'موسيقي', 'ايربودز', 'سوني', 'بوز', 'headphone', 'headphones', 'airpods', 'sony', 'bose', 'audio', 'earphone', 'noise'])) {
            $category = 'السماعات';
        }

        $brand = null;
        $brandMap = [
            'Apple' => ['apple', 'ابل', 'ايفون', 'iphone', 'macbook', 'ماك', 'ماكبوك', 'airpods', 'ايربودز'],
            'Samsung' => ['samsung', 'سامسونج', 'جالكسي', 'galaxy'],
            'Dell' => ['dell', 'ديل', 'xps'],
            'Lenovo' => ['lenovo', 'لينوفو', 'thinkbook'],
            'Sony' => ['sony', 'سوني', 'wh-1000', 'xm6'],
            'Bose' => ['bose', 'بوز', 'quietcomfort', 'qc ultra'],
        ];
        foreach ($brandMap as $name => $keywords) {
            if ($this->containsAny($text, $keywords)) {
                $brand = $name;
                break;
            }
        }

        $usages = [];
        $usageMap = [
            'camera' => ['تصوير', 'كاميرا', 'فيديو', 'محتوي', 'سوشيال', 'يوتيوب', 'camera', 'photo', 'photography', 'video', 'content'],
            'gaming' => ['العاب', 'لعب', 'قيمينق', 'جيمنج', 'ببجي', 'gaming', 'game', 'games'],
            'work' => ['عمل', 'شغل', 'مكتب', 'دراسه', 'جامعه', 'برمجه', 'تصميم', 'هندسه', 'work', 'study', 'university', 'office', 'coding', 'programming', 'design'],
            'travel' => ['سفر', 'طياره', 'تنقل', 'عزل', 'ضوضاء', 'هدوء', 'اجتماعات', 'موسيقى', 'موسيقي', 'صوت', 'travel', 'flight', 'noise', 'anc', 'music', 'calls', 'meetings'],
            'value' => ['ارخص', 'رخيص', 'اقتصادي', 'توفير', 'سعر مناسب', 'مناسبه', 'يومي', 'بسيط', 'cheap', 'cheapest', 'budget', 'affordable', 'value', 'daily'],
            'flagship' => ['افضل', 'اقوي', 'اعلي', 'فخم', 'احترافي', 'رائد', 'بريميوم', 'best', 'flagship', 'pro', 'premium', 'top', 'strongest'],
        ];
        foreach ($usageMap as $usage => $keywords) {
            if ($this->containsAny($text, $keywords)) {
                $usages[] = $usage;
            }
        }

        $budgets = $this->extractBudgets($text);
        $intent = 'recommend';
        if ($this->containsAny($text, ['دفع', 'تحويل', 'بنك', 'ايبان', 'كريمي', 'استلام', 'كاش', 'payment', 'bank', 'transfer', 'iban', 'cash', 'cod'])) {
            $intent = 'payment';
        } elseif ($this->containsAny($text, ['كوبون', 'خصم', 'كود', 'تخفيض', 'عرض', 'عروض', 'coupon', 'discount', 'promo', 'code', 'offer'])) {
            $intent = 'coupon';
        } elseif ($this->containsAny($text, ['ضريبه', 'الضريبه', 'tax', 'vat'])) {
            $intent = 'tax';
        } elseif ($this->containsAny($text, ['توصيل', 'شحن', 'طلب', 'طلبي', 'متى يوصل', 'delivery', 'shipping', 'order', 'track'])) {
            $intent = 'delivery';
        } elseif ($this->containsAny($text, ['متوفر', 'مخزون', 'نفذ', 'كميه', 'stock', 'available', 'out of stock'])) {
            $intent = 'stock';
        } elseif ($this->containsAny($text, ['كل المنتجات', 'عرض المنتجات', 'جميع الاجهزه', 'اجهزتكم', 'قائمه', 'catalog', 'all products', 'what do you sell', 'list'])) {
            $intent = 'catalog';
        } elseif ($this->containsAny($text, ['مقارنه', 'قارن', 'الفرق بين', 'compare', 'difference', 'vs'])) {
            $intent = 'compare';
        } elseif (
            $category === null
            && $brand === null
            && $usages === []
            && $budgets['max'] === null
            && $budgets['min'] === null
            && $this->containsAny($text, ['مرحبا', 'اهلا', 'السلام', 'هلا', 'صباح', 'مساء', 'hello', 'hi', 'hey', 'good morning', 'good evening'])
        ) {
            $intent = 'greeting';
        }

        return [
            'intent' => $intent,
            'category' => $category,
            'brand' => $brand,
            'usages' => $usages,
            'min_budget' => $budgets['min'],
            'max_budget' => $budgets['max'],
            'text' => $text,
        ];
    }

    private function extractBudgets(string $text): array
    {
        $values = [];
        if (preg_match_all('/(\d+(?:[.,]\d+)?)\s*(مليون|الف|الاف|k|m)?/iu', $text, $matches, PREG_SET_ORDER)) {
            foreach ($matches as $match) {
                $rawNum = str_replace(',', '', $match[1]);
                if (!is_numeric($rawNum)) {
                    continue;
                }
                $num = (float) $rawNum;
                $unit = mb_strtolower($match[2] ?? '');

                if (in_array($unit, ['مليون', 'm'], true)) {
                    $num *= 1000000;
                } elseif (in_array($unit, ['الف', 'الاف', 'k'], true)) {
                    $num *= 1000;
                }

                // Ignore small non-price numbers like model numbers ("iPhone 18", "13 inch", "3")
                if ($num >= 50000 && $num <= 10000000) {
                    $values[] = $num;
                }
            }
        }

        if ($values === [] && $this->containsAny($text, ['مليون', 'million'])) {
            $values[] = 1000000;
        }

        $min = null;
        $max = null;
        if (count($values) >= 2 && $this->containsAny($text, ['بين', 'من', 'الي', 'between', 'to', '-'])) {
            sort($values);
            $min = $values[0];
            $max = $values[count($values) - 1];
        } elseif (count($values) === 1) {
            if ($this->containsAny($text, ['فوق', 'اكثر من', 'اعلي من', 'above', 'over', 'more than'])) {
                $min = $values[0];
            } else {
                $max = $values[0];
            }
        }

        return ['min' => $min, 'max' => $max];
    }

    private function rankProducts(Collection $products, array $analysis): Collection
    {
        $intent = $analysis['intent'];
        if (in_array($intent, ['greeting', 'payment', 'coupon', 'tax', 'delivery'], true)) {
            return collect();
        }

        $scored = $products->map(function (Product $product) use ($analysis) {
            $score = 0;
            $price = (float) $product->selling_price;
            $catName = $product->category?->name ?? '';
            $brandName = $product->brand?->name ?? '';
            $nameLower = mb_strtolower($product->name);

            if ($analysis['category']) {
                $score += ($catName === $analysis['category']) ? 50 : -35;
            }
            if ($analysis['brand']) {
                $score += (strcasecmp($brandName, $analysis['brand']) === 0) ? 35 : -5;
            }

            if ($analysis['max_budget'] !== null) {
                if ($price <= $analysis['max_budget']) {
                    $score += 30;
                    // Reward devices close to budget so recommendations stay relevant
                    $ratio = $price / max(1, $analysis['max_budget']);
                    $score += (int) round($ratio * 15);
                } else {
                    $over = ($price - $analysis['max_budget']) / max(1, $analysis['max_budget']);
                    $score -= (int) round(min(45, $over * 60));
                }
            }
            if ($analysis['min_budget'] !== null) {
                $score += ($price >= $analysis['min_budget']) ? 20 : -20;
            }

            foreach ($analysis['usages'] as $usage) {
                if ($usage === 'camera') {
                    if ($catName === 'الهواتف') $score += 18;
                    if (str_contains($nameLower, 'pro') || str_contains($nameLower, 'ultra')) $score += 20;
                } elseif ($usage === 'gaming') {
                    if ($catName === 'الهواتف' && (str_contains($nameLower, 'ultra') || str_contains($nameLower, 'pro'))) $score += 22;
                    if ($catName === 'الحواسيب واللابتوبات') $score += 14;
                } elseif ($usage === 'work') {
                    if ($catName === 'الحواسيب واللابتوبات') $score += 30;
                    if (str_contains($nameLower, 'macbook') || str_contains($nameLower, 'xps') || str_contains($nameLower, 'thinkbook')) $score += 12;
                } elseif ($usage === 'travel') {
                    if ($catName === 'السماعات') $score += 30;
                    if (str_contains($nameLower, 'macbook')) $score += 10;
                } elseif ($usage === 'value') {
                    $score += (int) round(max(0, 30 - ($price / 45000)));
                } elseif ($usage === 'flagship') {
                    if (str_contains($nameLower, 'pro max') || str_contains($nameLower, 'ultra') || str_contains($nameLower, 'macbook') || str_contains($nameLower, 'airpods max')) {
                        $score += 22;
                    }
                    $score += (int) round($price / 100000);
                }
            }

            if ($product->quantity > 0) {
                $score += 12;
            } else {
                $score -= 10;
            }

            if (str_contains($analysis['text'], $nameLower)) {
                $score += 60;
            }

            return ['product' => $product, 'score' => $score];
        })->sortByDesc('score')->values();

        if ($analysis['intent'] === 'stock') {
            return $products->where('quantity', '>', 0)->take(4)->values();
        }
        if ($analysis['intent'] === 'catalog') {
            return $products->take(6)->values();
        }

        $filtered = $scored;
        if ($analysis['category']) {
            $byCat = $scored->filter(fn ($row) => ($row['product']->category?->name ?? '') === $analysis['category']);
            if ($byCat->isNotEmpty()) {
                $filtered = $byCat;
            }
        }

        return $filtered->take(3)->pluck('product')->values();
    }

    private function serializeRecommendations(Collection $products): array
    {
        return $products->map(fn (Product $product) => [
            'id' => $product->id,
            'name' => $product->name,
            'category' => $product->category?->name,
            'brand' => $product->brand?->name,
            'selling_price' => (float) $product->selling_price,
            'quantity' => (int) $product->quantity,
            'image_path' => $product->image_path,
            'is_active' => (bool) $product->is_active,
        ])->values()->all();
    }

    private function buildDemoReply(
        string $message,
        string $language,
        Collection $products,
        Collection $recommendations,
        array $analysis,
        array $context
    ): string {
        $isAr = $language === 'ar';
        $intent = $analysis['intent'];
        $fmt = fn (float $value) => number_format($value, 0).' '.($isAr ? 'ر.ي' : 'YER');

        if ($intent === 'greeting') {
            return $isAr
                ? "أهلاً بك في متجر تقنية اليمن! أنا مساعد التسوق الذكي.\nيمكنني مساعدتك في اختيار أفضل جهاز من منتجاتنا الـ {$products->count()} حسب استخدامك وميزانيتك.\nجرّب أن تسألني مثلاً: «أريد هاتف للتصوير بميزانية 800 ألف» أو «أفضل لابتوب للدراسة» أو «طرق الدفع والضريبة»."
                : "Welcome to Yemen Technology! I am your smart shopping assistant.\nI can recommend the best match from our {$products->count()} active devices based on your usage and budget.\nTry asking: \"Phone for photography under 800k\", \"Laptop for study\", or \"Payment methods and tax\".";
        }

        if ($intent === 'payment') {
            return $isAr
                ? "نوفر طريقتين للدفع:\n• الدفع عند الاستلام.\n• التحويل البنكي إلى {$context['bank_name']} — صاحب الحساب: {$context['bank_account_name']} — رقم الآيبان: {$context['bank_iban']} (مع إدخال رقم المرجع أو إرفاق إيصال التحويل عند إتمام الطلب)."
                : "We offer two payment methods:\n• Cash on delivery.\n• Bank transfer to {$context['bank_name']} — Account holder: {$context['bank_account_name']} — IBAN: {$context['bank_iban']} (enter the transfer reference or attach the receipt at checkout).";
        }

        if ($intent === 'tax') {
            return $isAr
                ? "نسبة الضريبة الحالية في المتجر هي {$context['tax_rate']}% وتُحسب تلقائياً في السلة وعند إتمام الطلب بعد تطبيق أي كوبون خصم."
                : "The current store tax rate is {$context['tax_rate']}%, calculated automatically in the cart and at checkout after any coupon discount.";
        }

        if ($intent === 'coupon') {
            if (count($context['active_coupons']) > 0) {
                $list = collect($context['active_coupons'])->take(3)->map(function ($coupon) use ($fmt) {
                    $amount = $coupon['type'] === 'fixed' ? $fmt($coupon['value']) : "{$coupon['value']}%";
                    return "{$coupon['code']} ({$amount})";
                })->implode('، ');

                return $isAr
                    ? "نعم! توجد كوبونات خصم مفعّلة حالياً يمكنك تطبيقها داخل سلة التسوق: {$list}."
                    : "Yes! Active discount coupons you can apply in your cart right now: {$list}.";
            }

            return $isAr
                ? 'لا توجد كوبونات خصم مفعّلة حالياً، لكن يمكنك إدخال أي كود خصم تملكه في صفحة السلة.'
                : 'There are no active coupons listed right now, but you can enter any valid coupon code in your cart.';
        }

        if ($intent === 'delivery') {
            return $isAr
                ? 'بعد تأكيد الطلب من السلة، يمكنك متابعة حالته مباشرة من قسم «طلباتي» (قيد المراجعة ← قيد التجهيز ← تم الشحن ← مكتمل).'
                : 'Once you place your order from the cart, you can track its status in "My orders" (Pending → Processing → Shipped → Completed).';
        }

        if ($intent === 'compare') {
            return $isAr
                ? 'يمكنك مقارنة حتى 3 أجهزة من نفس الفئة مباشرة عبر زر «مقارنة» أسفل كل منتج لعرض الفروقات جنباً إلى جنب. وهذه أبرز الخيارات المقترحة للبدء بها:'
                : 'You can compare up to 3 devices from the same category using the "Compare" button on each product card. Here are strong options to start with:';
        }

        if ($intent === 'stock') {
            $inStockCount = $products->where('quantity', '>', 0)->count();
            $outOfStock = $products->where('quantity', '=', 0)->pluck('name')->implode('، ');

            return $isAr
                ? "يوجد حالياً {$inStockCount} منتج متوفر في المخزون وجاهز للطلب."
                    .($outOfStock ? " المنتج غير المتوفر حالياً: {$outOfStock}." : '')
                    ."\nإليك أبرز الأجهزة المتوفرة الآن:"
                : "There are currently {$inStockCount} devices in stock and ready to order."
                    .($outOfStock ? " Currently out of stock: {$outOfStock}." : '')
                    ."\nHere are top in-stock devices:";
        }

        if ($recommendations->isEmpty()) {
            return $isAr
                ? 'لم أجد مطابقة مباشرة، أخبرني بالفئة (هاتف، لابتوب، سماعة)، الاستخدام، والميزانية وسأرشّح لك الأنسب فوراً.'
                : 'I could not find a direct match. Tell me the category (phone, laptop, headphones), your usage, and your budget.';
        }

        $budgetNote = '';
        if ($analysis['max_budget'] !== null) {
            $anyWithinBudget = $recommendations->contains(fn (Product $p) => (float) $p->selling_price <= $analysis['max_budget']);
            if ($anyWithinBudget) {
                $budgetNote = $isAr
                    ? "بناءً على ميزانيتك حتى {$fmt($analysis['max_budget'])}،"
                    : "Based on your budget up to {$fmt($analysis['max_budget'])},";
            } else {
                $budgetNote = $isAr
                    ? "لا يوجد جهاز ضمن ميزانية {$fmt($analysis['max_budget'])} بالضبط، لكن هذه أقرب البدائل من متجرنا:"
                    : "No device sits strictly under {$fmt($analysis['max_budget'])}, so here are the closest options in our store:";
            }
        }

        $lines = $recommendations->map(function (Product $product) use ($isAr, $fmt) {
            $stockText = $product->quantity > 0
                ? ($isAr ? "متوفر ({$product->quantity})" : "In stock ({$product->quantity})")
                : ($isAr ? 'غير متوفر حالياً' : 'Out of stock');
            $reason = $this->shortReason($product, $isAr);
            return "• {$product->name} — {$fmt((float) $product->selling_price)} — {$stockText} ({$reason})";
        })->implode("\n");

        $outSelected = $recommendations->first(fn (Product $p) => $p->quantity === 0);
        $stockWarning = $outSelected
            ? ($isAr
                ? "\nملاحظة: {$outSelected->name} غير متوفر حالياً بالمخزون، لذا أدرجت لك بدائل متوفرة."
                : "\nNote: {$outSelected->name} is currently out of stock, so I included available alternatives.")
            : '';

        if ($isAr) {
            $intro = $budgetNote ?: 'إليك أفضل الترشيحات من منتجات متجر تقنية اليمن بناءً على سؤالك:';
            return "{$intro}\n{$lines}{$stockWarning}";
        }

        $intro = $budgetNote ?: 'Here are the best recommendations from Yemen Technology based on your request:';
        return "{$intro}\n{$lines}{$stockWarning}";
    }

    private function shortReason(Product $product, bool $isAr): string
    {
        $name = mb_strtolower($product->name);
        if (str_contains($name, 'pro max')) return $isAr ? 'أعلى أداء وكاميرا وشاشة' : 'Top flagship performance and camera';
        if (str_contains($name, 's26 ultra')) return $isAr ? 'ممتاز للتصوير والألعاب والأداء العالي' : 'Great for camera, gaming, and power';
        if (str_contains($name, '18 pro')) return $isAr ? 'أداء رائد وتصوير احترافي بحجم عملي' : 'Pro camera and flagship chip';
        if (str_contains($name, 'iphone 17')) return $isAr ? 'توازن رائع بين السعر والأداء' : 'Balanced value and flagship quality';
        if (str_contains($name, 's26+')) return $isAr ? 'شاشة كبيرة وبطارية قوية للاستخدام اليومي' : 'Large screen and solid battery';
        if (str_contains($name, 'a57')) return $isAr ? 'خيار اقتصادي للاستخدام اليومي' : 'Budget-friendly daily phone';
        if (str_contains($name, 'macbook')) return $isAr ? 'ممتاز للعمل والدراسة والبطارية الطويلة' : 'Excellent for work, study, and battery life';
        if (str_contains($name, 'xps')) return $isAr ? 'تصميم نحيف وأداء قوي للأعمال' : 'Sleek build and strong business performance';
        if (str_contains($name, 'thinkbook')) return $isAr ? 'أفضل قيمة سعرية للدراسة والعمل المكتبي' : 'Best value laptop for study and office';
        if (str_contains($name, 'airpods max')) return $isAr ? 'أعلى جودة صوت وتكامل ممتاز مع أجهزة Apple' : 'Premium audio and Apple ecosystem';
        if (str_contains($name, 'bose')) return $isAr ? 'راحة فائقة وعزل ضوضاء قوي للسفر' : 'Superior comfort and ANC for travel';
        if (str_contains($name, 'sony')) return $isAr ? 'أفضل قيمة وسعر لعزل الضوضاء والموسيقى' : 'Best value ANC headphones';

        return $isAr ? ($product->category?->name ?? 'جهاز تقني') : ($product->category?->name ?? 'Tech device');
    }

    private function callLiveProvider(
        string $message,
        array $history,
        string $language,
        Collection $products,
        Collection $recommendations,
        array $context
    ): ?string {
        $apiKey = (string) config('services.ai_assistant.api_key');
        $provider = $this->provider();
        $catalogSummary = $products->map(function (Product $product) {
            return sprintf(
                '- %s | Category: %s | Brand: %s | Price: %s YER | Stock: %d',
                $product->name,
                $product->category?->name ?? '-',
                $product->brand?->name ?? '-',
                number_format((float) $product->selling_price, 0),
                (int) $product->quantity
            );
        })->implode("\n");

        $systemPrompt = implode("\n", [
            'You are the helpful customer-support & shopping assistant for "Yemen Technology" (تقنية اليمن).',
            $language === 'ar'
                ? 'Respond concisely in clear Arabic.'
                : 'Respond concisely in clear English.',
            'Only recommend products that appear in the store catalog below. Never invent prices or products.',
            'Clearly mention if a device is out of stock (Stock: 0) and suggest an in-stock alternative.',
            "Tax rate: {$context['tax_rate']}%. Payment: Cash on delivery, or bank transfer ({$context['bank_name']}, {$context['bank_account_name']}, IBAN: {$context['bank_iban']}).",
            "Store Catalog:\n{$catalogSummary}",
        ]);

        try {
            if ($provider === 'gemini') {
                $model = config('services.ai_assistant.model') ?: 'gemini-2.0-flash';
                $url = config('services.ai_assistant.api_url')
                    ?: "https://generativelanguage.googleapis.com/v1beta/models/{$model}:generateContent";

                $contents = [];
                foreach (array_slice($history, -6) as $turn) {
                    $contents[] = [
                        'role' => $turn['role'] === 'assistant' ? 'model' : 'user',
                        'parts' => [['text' => $turn['content']]],
                    ];
                }
                $contents[] = [
                    'role' => 'user',
                    'parts' => [['text' => $message]],
                ];

                $response = Http::timeout(20)->post("{$url}?key={$apiKey}", [
                    'systemInstruction' => ['parts' => [['text' => $systemPrompt]]],
                    'contents' => $contents,
                    'generationConfig' => ['temperature' => 0.4, 'maxOutputTokens' => 500],
                ]);

                if ($response->successful()) {
                    $reply = $response->json('candidates.0.content.parts.0.text');
                    return is_string($reply) && trim($reply) !== '' ? trim($reply) : null;
                }

                return null;
            }

            $model = config('services.ai_assistant.model') ?: 'gpt-4o-mini';
            $url = config('services.ai_assistant.api_url') ?: 'https://api.openai.com/v1/chat/completions';

            $messages = [['role' => 'system', 'content' => $systemPrompt]];
            foreach (array_slice($history, -6) as $turn) {
                $messages[] = ['role' => $turn['role'], 'content' => $turn['content']];
            }
            $messages[] = ['role' => 'user', 'content' => $message];

            $response = Http::timeout(20)
                ->withToken($apiKey)
                ->post($url, [
                    'model' => $model,
                    'messages' => $messages,
                    'temperature' => 0.4,
                    'max_tokens' => 500,
                ]);

            if ($response->successful()) {
                $reply = $response->json('choices.0.message.content');
                return is_string($reply) && trim($reply) !== '' ? trim($reply) : null;
            }
        } catch (\Throwable) {
            return null;
        }

        return null;
    }

    private function containsAny(string $text, array $keywords): bool
    {
        foreach ($keywords as $keyword) {
            if ($keyword !== '' && str_contains($text, $this->normalizeText($keyword))) {
                return true;
            }
        }

        return false;
    }
}
