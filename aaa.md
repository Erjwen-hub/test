# توثيق الإضافات الجديدة للمشروع وكيفية تنفيذها

يوثّق هذا الملف الإضافات والتحسينات التي أُضيفت إلى مشروع **تقنية اليمن (`yemen-technology-system`)** بعد التوثيق السابق في [NEW.md](file:///c:/Users/Elite/yemen-technology-system/NEW.md) (آخر تعديل له في `2026-12-15`)، مع شرح آلية عمل كل إضافة والملفات المرتبطة بها.

جميع المسارات أدناه نسبية إلى جذر المشروع: `c:\Users\Elite\yemen-technology-system`

---

## ملخص سريع للإضافات الجديدة

1. **مساعد التسوق الذكي (AI Shopping Assistant)** — يعمل بثلاث طبقات: مزوّد ذكاء اصطناعي خارجي (OpenAI أو Gemini)، ثم وضع تجريبي ذكي على الخادم، ثم احتياطي محلي في المتصفح.
2. **مقارنة المنتجات جنباً إلى جنب (Product Comparison)** — مقارنة حتى 3 منتجات من نفس الفئة مع زر لإظهار الفروقات فقط.
3. **نظام التسعير، الضريبة، وكوبونات الخصم** — حساب كامل من جهة الخادم وتخزين القيم داخل جدول الطلبات.
4. **الدفع بالتحويل البنكي مع رقم المرجع ورفع الإيصال** — تخزين الإيصالات محلياً ونسخ رقم الآيبان بنقرة واحدة.
5. **إيميلات تأكيد الطلب** — إرسال نسخة للعميل ونسخة للمدير مع دعم وضع المعاينة (`log`/`array`).
6. **سجل نشاط الإدارة وتنظيم لوحة التحكم** — 8 أقسام منظّمة مع تسجيل تلقائي لعمليات الإدارة وبحث مباشر في السجل.
7. **صور منتجات فوتوغرافية حقيقية وتخصيص خلفية المتجر** — 15 صورة JPG جديدة وخلفية ضبابية مع 4 سمات ألوان.
8. **توسيع الاختبارات وسكربتات الواجهة** — ارتفاع اختبارات Laravel إلى 22 اختباراً وإضافة سكربتات `check` و`build` و`preview`.

---

## 1. مساعد التسوق الذكي (AI Shopping Assistant)

### الهدف
توفير مساعد دردشة عائم داخل المتجر يساعد المستخدم في اختيار الجهاز المناسب حسب الفئة والعلامة التجارية والاستخدام والميزانية، والإجابة عن أسئلة الدفع والضريبة والكوبونات والتوصيل والمخزون.

### كيف تم عمله؟

- **إعدادات المزوّد في الخادم:**
  - أُضيف قسم `ai_assistant` في `backend/config/services.php` يقرأ المتغيرات: `AI_PROVIDER` و`AI_API_KEY` و`AI_MODEL` و`AI_API_URL`.
  - وُثّقت هذه المتغيرات في `backend/.env.example`.
- **الواجهات البرمجية (API):**
  - `GET /api/assistant/status` — يعيد وضع التشغيل الحالي (`live` إذا وُجد `AI_API_KEY`، أو `demo` إذا لم يوجد) مع اسم المزوّد.
  - `POST /api/assistant/chat` — يستقبل الرسالة (`message`) واللغة (`ar`/`en`) وآخر سجل محادثة (`history` حتى 10 رسائل، ويُرسل آخر 6 رسائل للمزوّد).
- **آلية المعالجة في `backend/app/Http/Controllers/Api/AssistantApiController.php`:**
  1. **الوضع المباشر (`callLiveProvider`):**
     - إذا كان `AI_API_KEY` مضبوطاً، يُبنى System Prompt يتضمن الكتالوج النشط كاملاً (الاسم، الفئة، العلامة التجارية، السعر، المخزون) مع نسبة الضريبة وبيانات التحويل البنكي.
     - يدعم **Gemini** (الافتراضي `gemini-2.0-flash`) و**OpenAI** (الافتراضي `gpt-4o-mini`) بمهلة 20 ثانية و`temperature: 0.4`.
  2. **الوضع التجريبي الذكي على الخادم (`buildDemoReply`):**
     - يُستخدم تلقائياً عند غياب المفتاح أو فشل الاتصال بالمزوّد.
     - **تطبيع النص العربي (`normalizeText`):** تحويل الأرقام الهندية `٠-٩` إلى لاتينية، وتوحيد `أ/إ/آ ← ا`، و`ة ← ه`، و`ى ← ي`.
     - **تحليل النية (`analyzeQuery`):** يميّز بين `greeting` و`payment` و`coupon` و`tax` و`delivery` و`stock` و`catalog` و`compare` و`recommend`.
     - **استخراج الميزانية (`extractBudgets`):** يفهم وحدات مثل `ألف`/`آلاف`/`مليون`/`k`/`m` والنطاقات (`بين` / `من ... إلى`)، ويتجاهل الأرقام الصغيرة غير السعرية (مثل `iPhone 18` أو `13 inch`) باشتراط كون الرقم بين `50,000` و`10,000,000`.
     - **التقييم والترتيب (`rankProducts`):** يحتسب نقاطاً للمنتجات حسب الفئة، العلامة، الميزانية، نوع الاستخدام (`camera`, `gaming`, `work`, `travel`, `value`, `flagship`)، وتوفر المخزون، ثم يعيد أفضل 3 ترشيحات مع سبب قصير (`shortReason`).
     - يقرأ سياق المتجر الحي من قاعدة البيانات (نسبة الضريبة، بيانات البنك، الكوبونات المفعّلة).
- **واجهة الدردشة في `frontend/src/app.js` و`frontend/src/style.css`:**
  - عنصر `#assistant-widget` في `frontend/index.html`.
  - يعرض زر دردشة عائم، نافذة حوار بشعار الوضع (`demo`/`live`)، أزرار اقتراحات سريعة، مؤشر كتابة متحرك، وبطاقات منتجات مقترحة بأزرار **عرض المنتج** و**أضف للسلة** مباشرة.
  - يتضمن احتياطياً محلياً (`localSmartAssistantReply`) يعمل في المتصفح إذا تعذّر الوصول إلى `/api/assistant/chat`.
  - يتجاوب موضع الزر تلقائياً فوق شريط المقارنة عند ظهوره باستخدام `body:has(.comparison-bar:not(.hidden))`.

### الملفات المرتبطة
- `backend/app/Http/Controllers/Api/AssistantApiController.php`
- `backend/config/services.php`
- `backend/.env.example`
- `backend/routes/api.php`
- `frontend/index.html`
- `frontend/src/app.js`
- `frontend/src/style.css`

---

## 2. مقارنة المنتجات جنباً إلى جنب (Product Comparison)

### الهدف
السماح للمستخدم باختيار حتى 3 منتجات من الفئة نفسها ومقارنة أسعارها ومواصفاتها في جدول واضح.

### كيف تم عمله؟

- **التخزين المحلي:** تُحفظ المعرّفات المختارة في `localStorage` تحت المفتاح `yemen-technology-compare` (بحد أقصى 3 منتجات).
- **التحقق من القواعد في `toggleComparison`:**
  - يمنع اختيار أكثر من 3 منتجات ويعرض رسالة تنبيه.
  - يجلب بيانات المنتج من `/api/products/{id}` إذا لم تكن مخزنة محلياً، ويمنع مقارنة منتجات من فئات مختلفة.
- **شريط المقارنة السفلي (`#comparison-bar`):**
  - يُبنى عبر `renderComparisonBar` ويعرض صوراً مصغرة للمنتجات المختارة، عدّاداً، زر حذف لكل منتج، زر مسح الكل، وزر بدء المقارنة (يُفعّل عند اختيار منتجين على الأقل).
- **صفحة المقارنة (`loadComparisonView`):**
  - تعرض جدولاً يضم: الصورة، الاسم، الفئة، السعر، الشاشة، المعالج، الرام، البطارية، والكاميرا.
  - تعتمد المواصفات التفصيلية على دالة `getComparisonSpecs` داخل `app.js`.
  - يتوفر زر للتبديل بين عرض **جميع الصفوف** أو **الفروقات فقط** (`differencesOnly`) مع تمييز الصفوف المختلفة بالصنف `.comparison-different`.
- **تحديث البيانات عند التحميل:** تستدعي `initialize()` دالة `hydrateComparisonProducts()` لجلب أحدث تفاصيل المنتجات وحذف أي منتج لم يعد متوفراً.

### الملفات المرتبطة
- `frontend/index.html`
- `frontend/src/app.js`
- `frontend/src/style.css`

---

## 3. نظام التسعير والضريبة وكوبونات الخصم

### الهدف
إضافة حساب حقيقي وموثوق للخصومات والضريبة من جهة الخادم بدلاً من الاكتفاء بالمجموع الفرعي، مع إتاحة إدارتها من لوحة التحكم.

### كيف تم عمله؟

- **قاعدة البيانات (`2026_12_22_192000_create_store_pricing_tables.php`):**
  - إنشاء جدول `store_settings` (`key` فريد، `value`) لتخزين `tax_rate` وبيانات البنك.
  - إنشاء جدول `coupons` (`code` فريد، `type`: `percent`/`fixed`، `value`، `starts_at`، `expires_at`، `is_active`).
  - إضافة الأعمدة `coupon_code` و`discount_amount` و`tax_amount` إلى جدول `orders`.
- **النماذج (Models):**
  - إضافة `StoreSetting.php` و`Coupon.php`.
  - تحديث `Order.php` بإضافة الحقول الجديدة إلى `$fillable` و`$casts`.
- **البذّار (`DatabaseSeeder.php`):**
  - يضيف القيمة الافتراضية `tax_rate = 5`.
  - يضيف 3 كوبونات مفعّلة: `YT10` (10%)، `YEMEN10` (10%)، `TECH20` (20%).
- **الحساب من جهة الخادم:**
  - في `CartApiController.php` و`OrderApiController.php`:
    - البحث عن الكوبون بصيغة أحرف كبيرة مع التحقق من `is_active` ونطاق التاريخين `starts_at` و`expires_at`.
    - حساب الخصم: إذا كان `fixed` لا يتجاوز المجموع الفرعي، وإذا كان `percent` يُحسب كنسبة مئوية مقربة إلى منزلتين.
    - حساب الضريبة على المبلغ الخاضع بعد الخصم: `max(0, subtotal - discount) × (tax_rate / 100)` مع تقييد النسبة بين `0` و`100`.
    - تخزين `coupon_code` و`discount_amount` و`tax_amount` في الطلب، ثم حذف `coupon_code` من الجلسة بعد إتمام الطلب.
- **الواجهات البرمجية:**
  - للمتجر والسلة: `GET /api/pricing` و`POST /api/coupons/apply`.
  - للإدارة: `GET /api/admin/pricing` و`PUT /api/admin/pricing` و`POST /api/admin/coupons` و`PATCH /api/admin/coupons/{coupon}` و`DELETE /api/admin/coupons/{coupon}`.
  - *ملاحظة تقنية:* مسارات `/admin/pricing` و`/admin/coupons*` في `backend/routes/api.php` محمية بالوسيط `admin.permission:admin.access`، بينما تُظهر الواجهة الأمامية قسمَي الكوبونات والإعدادات لمن يملك صلاحية `manage-products`.
- **الواجهة الأمامية:**
  - حقل تطبيق الكوبون داخل السلة مع عرض تفصيلي لـ: المجموع الفرعي، الخصم، الضريبة ونسبتها، والإجمالي النهائي.
  - عرض الخصم والضريبة والكوبون داخل صفحة تفاصيل الطلب.

### الملفات المرتبطة
- `backend/database/migrations/2026_12_22_192000_create_store_pricing_tables.php`
- `backend/app/Models/StoreSetting.php`
- `backend/app/Models/Coupon.php`
- `backend/app/Models/Order.php`
- `backend/database/seeders/DatabaseSeeder.php`
- `backend/app/Http/Controllers/Api/CartApiController.php`
- `backend/app/Http/Controllers/Api/OrderApiController.php`
- `backend/app/Http/Controllers/Api/AdminApiController.php`
- `backend/routes/api.php`
- `frontend/src/app.js`

---

## 4. التحويل البنكي مع رقم المرجع ورفع الإيصال

### الهدف
دعم التحويل البنكي كطريقة دفع مكتملة تتضمن عرض بيانات البنك القابلة للتعديل من الإدارة، وإلزام العميل برقم مرجع التحويل، وإمكانية إرفاق إيصال الدفع.

### كيف تم عمله؟

- **قاعدة البيانات (`2026_12_22_190000_add_bank_transfer_details_to_payments_table.php`):**
  - إضافة العمود `receipt_path` (اختياري) إلى جدول `payments`.
- **النموذج:** إضافة `receipt_path` إلى `$fillable` في `backend/app/Models/Payment.php`.
- **الإعدادات:** تخزين `bank_name` و`bank_account_name` و`bank_iban` في جدول `store_settings` وإرجاعها عبر `/api/pricing` و`/api/admin/pricing`.
- **التحقق والتخزين في `OrderApiController@store`:**
  - التحقق من `payment_reference` بقاعدة `required_if:payment_method,bank_transfer`.
  - التحقق من `payment_receipt` بقاعدة `mimes:jpg,jpeg,png,webp,pdf` وبحجم أقصى `5120` كيلوبايت (5 ميجابايت).
  - حفظ الملف المرفوع داخل `payment_receipts` على القرص `local`.
  - حفظ `payment_reference` داخل `transaction_id` ومسار الإيصال داخل `receipt_path`.
- **الواجهة الأمامية (`showCheckout` و`submitCheckout`):**
  - عند اختيار `bank_transfer` يظهر صندوق `#bank-transfer-details` تلقائياً ويجلب بيانات البنك المحدّثة من `/api/pricing`.
  - يتضمن زر نسخ للآيبان عبر `navigator.clipboard.writeText`.
  - تُرسل بيانات النموذج باستخدام `FormData` لدعم رفع الملف، وعدّلت دالة `api()` لكي لا تفرض `Content-Type: application/json` عندما يكون الجسم من نوع `FormData`.
  - يظهر رقم المرجع (`transaction_id`) في صفحة تفاصيل الطلب وبطاقات الطلبات داخل لوحة الإدارة.

### الملفات المرتبطة
- `backend/database/migrations/2026_12_22_190000_add_bank_transfer_details_to_payments_table.php`
- `backend/app/Models/Payment.php`
- `backend/app/Http/Controllers/Api/OrderApiController.php`
- `backend/app/Http/Controllers/Api/CartApiController.php`
- `backend/app/Http/Controllers/Api/AdminApiController.php`
- `frontend/src/app.js`
- `frontend/src/style.css`

---

## 5. رسائل البريد الإلكتروني لتأكيد الطلب

### الهدف
إرسال ملخص منسّق للطلب إلى بريد العميل وبريد الإدارة فور إتمام الشراء، دون تعطيل إنشاء الطلب في حال فشل البريد.

### كيف تم عمله؟

- **فئة البريد (`backend/app/Mail/OrderConfirmationMail.php`):**
  - تقبل كائن `Order` ومتغيراً منطقياً `$isAdmin` لتغيير العنوان والموضوع بين نسخة العميل ونسخة المدير.
- **القالب (`backend/resources/views/emails/order-confirmation.blade.php`):**
  - قالب HTML باللغة العربية واتجاه `RTL` يحتوي على: رقم الطلب، بيانات العميل والمستلم والهاتف والعنوان، طريقة الدفع، جدول المنتجات والكميات والأسعار، الخصم، الضريبة، والإجمالي.
- **الإعدادات:**
  - إضافة `'admin_address' => env('MAIL_ADMIN_ADDRESS', 'admin@example.com')` في `backend/config/mail.php`.
  - توثيق `MAIL_ADMIN_ADDRESS` في `backend/.env.example`.
- **الإرسال الآمن في `OrderApiController@store`:**
  - يرسل رسالة للعميل، ورسالة للإدارة إذا كان عنوانها مختلفاً عن بريد العميل.
  - يغلف الإرسال بكتلة `try/catch` مع `report($exception)` حتى لا يتراجع الطلب إذا تعطّل خادم البريد.
  - يُرجع كائن `email_status` مع استجابة الطلب: يكون `mode: 'preview'` إذا كان `MAIL_MAILER` هو `log` أو `array`، و`mode: 'sent'` خلاف ذلك، مع قائمة `recipients` ورسالة توضيحية.
- **الواجهة الأمامية:** تحفظ `latestEmailStatus` وتعرض تنبيهاً بعد إتمام الشراء، بالإضافة إلى شريط معاينة داخل صفحة تفاصيل الطلب.

### الملفات المرتبطة
- `backend/app/Mail/OrderConfirmationMail.php`
- `backend/resources/views/emails/order-confirmation.blade.php`
- `backend/config/mail.php`
- `backend/.env.example`
- `backend/app/Http/Controllers/Api/OrderApiController.php`
- `frontend/src/app.js`

---

## 6. سجل نشاط الإدارة وإعادة تنظيم لوحة التحكم

### الهدف
توثيق كل عملية إدارية (مَن قام بها، ماذا حدث، متى، ومن أي عنوان IP)، مع تنظيم لوحة الإدارة في أقسام واضحة وسهلة الوصول.

### كيف تم عمله؟

- **قاعدة البيانات (`2026_12_22_210000_create_admin_activity_logs_table.php`):**
  - جدول `admin_activity_logs` يحتوي على: `user_id` (مفتاح أجنبي مع `nullOnDelete`)، `action`، `subject`، `description`، `ip_address`، والطوابع الزمنية.
- **النموذج:** `backend/app/Models/AdminActivityLog.php` بعلاقة `user()`.
- **التسجيل التلقائي في `AdminApiController.php`:**
  - دالة `logActivity()` تتحقق من وجود الجدول عبر `Schema::hasTable` وتبتلع الأخطاء حتى لا تعرقل أي عملية إدارية.
  - الإجراءات المسجّلة تلقائياً:
    - `user.role.updated` — تغيير دور مستخدم.
    - `role.permissions.updated` — تعديل صلاحيات دور.
    - `product.created` / `product.updated` — إضافة أو تحديث منتج.
    - `pricing.updated` — تعديل الضريبة أو بيانات التحويل البنكي.
    - `coupon.created` / `coupon.updated` / `coupon.deleted` — إدارة الكوبونات.
    - `order.status.updated` — تحديث حالة طلب.
- **الواجهة البرمجية:** `GET /api/admin/activity` يعيد أحدث 100 سجل مع بيانات المستخدم المنفّذ.
- **تنظيم لوحة الإدارة في الواجهة (`frontend/src/app.js`):**
  - تقسيم اللوحة إلى **8 أقسام** عبر `getAdminSections()`:
    1. نظرة عامة (`overview`) — بطاقات الأقسام + أحدث 5 أنشطة.
    2. المنتجات (`products`).
    3. الطلبات (`orders`) — يعرض أيضاً رقم المرجع البنكي وعنوان العميل.
    4. الكوبونات (`coupons`) — إنشاء، تفعيل/تعطيل، وحذف الكوبونات.
    5. الإعدادات (`settings`) — نسبة الضريبة وبيانات البنك والآيبان.
    6. المستخدمون (`users`).
    7. الأدوار (`roles`).
    8. سجل النشاط (`activity`) — بحث فوري في المتصفح حسب المستخدم أو الإجراء أو الوصف أو الموضوع أو IP، مع زر تحديث.

### الملفات المرتبطة
- `backend/database/migrations/2026_12_22_210000_create_admin_activity_logs_table.php`
- `backend/app/Models/AdminActivityLog.php`
- `backend/app/Http/Controllers/Api/AdminApiController.php`
- `backend/routes/api.php`
- `frontend/src/app.js`
- `frontend/src/style.css`

---

## 7. الصور الفوتوغرافية الحقيقية وتخصيص خلفية المتجر

### الهدف
الارتقاء بالمظهر البصري للمتجر عبر صور منتجات حقيقية بدلاً من الاقتصار على رسوم SVG، وخلفية قابلة للتخصيص.

### كيف تم عمله؟

- **صور المنتجات الفوتوغرافية (15 ملف JPG):**
  - الهواتف (`frontend/public/images/products/phones/`):
    - `Samsung Galaxy S26 Ultra.jpg`، `Samsung Galaxy S26+.jpg`، `Samsung Galaxy A57.jpg`
    - `iPhone 18 Pro Max.jpg`، `iPhone 18 Pro.jpg`، `iPhone 17.jpg`
  - اللابتوبات (`frontend/public/images/products/laptops/`):
    - `Apple MacBook Air 13-inch (M5).jpg` (+ نسخة `-back.jpg`)
    - `Dell XPS 13.jpg` (+ نسخة `-back.jpg`)
    - `Lenovo ThinkBook 14x.jpg` (+ نسخة `-back.jpg`)
  - السماعات (`frontend/public/images/products/headphones/`):
    - `Sony WH-1000XM6.jpg`، `Bose QuietComfort Ultra Headphones (2nd Gen).jpg`، `Apple AirPods Max 2.jpg`
  - **طريقة الربط:** دالة `getProductImage()` في `app.js` تربط أسماء المنتجات الـ 12 بالصور الفوتوغرافية، وعند فشل التحميل تتراجع تلقائياً عبر `onerror` إلى دالة `getProductFallbackImage()` التي تعرض مسار `SVG` المحلي المخزن في قاعدة البيانات.
  - *ملاحظة:* الصور الخلفية للّابتوبات (`*-back.jpg`) مضافة داخل المجلد لكنها غير مربوطة حالياً في كود الواجهة الأمامية.
- **خلفية المتجر ولوحة السمات:**
  - أُضيفت صورة `frontend/public/images/background.jpg` وتُعرض خلف طبقة ضبابية متدرجة عبر `body::before` في `style.css` (`filter: blur(4px)`).
  - أُضيف زر 🎨 في شريط التنقل لفتح لوحة `#background-settings-panel` في `frontend/index.html`.
  - توفر 4 سمات جاهزة (`tech`، `night`، `clean`، `sky`) تُحفظ في `localStorage` تحت المفتاح `yemen-technology-background` وتُطبّق عبر متغيرات CSS: `--store-overlay-a` و`--store-overlay-b` و`--store-theme-color`.

### الملفات المرتبطة
- `frontend/public/images/products/phones/*.jpg`
- `frontend/public/images/products/laptops/*.jpg`
- `frontend/public/images/products/headphones/*.jpg`
- `frontend/public/images/background.jpg`
- `frontend/index.html`
- `frontend/src/app.js`
- `frontend/src/style.css`

---

## 8. الاختبارات وسكربتات الواجهة والتوثيق

- **توسيع اختبارات Laravel في `backend/tests/Feature/ExampleTest.php` إلى 22 اختباراً،** شملت الإضافات الجديدة:
  - `test_admin_can_list_toggle_and_delete_coupons`
  - `test_coupon_and_tax_are_calculated_server_side`
  - `test_checkout_sends_customer_and_admin_confirmation_emails`
  - `test_bank_transfer_checkout_requires_reference_and_saves_receipt`
- **تحديث `frontend/package.json`:** إضافة سكربتات `preview` و`check` و`build` (تشغّل `node --check src/app.js`).
- **ملفات توثيق مضافة/محدّثة:**
  - `STUDY_GUIDE.md`
  - `backend/README.md`
  - `frontend/README.md`

---

## 9. أوامر التحديث والتشغيل بعد هذه الإضافات

عند سحب أو تشغيل المشروع بعد هذه الإضافات، نفّذ الترحيلات والبذّار لتفعيل الجداول والأعمدة الجديدة:

```powershell
Set-Location C:\Users\Elite\yemen-technology-system\backend
php artisan migrate
php artisan db:seed
php artisan test
```

لتفعيل الوضع المباشر للمساعد الذكي اختيارياً، أضف القيم التالية إلى `backend/.env`:

```env
AI_PROVIDER=openai
AI_API_KEY=your_api_key_here
AI_MODEL=gpt-4o-mini
```

أو باستخدام Gemini:

```env
AI_PROVIDER=gemini
AI_API_KEY=your_api_key_here
AI_MODEL=gemini-2.0-flash
```

ولتفعيل إرسال البريد الفعلي بدلاً من وضع المعاينة (`log`)، اضبط إعدادات `MAIL_*` و`MAIL_ADMIN_ADDRESS` في `backend/.env`.

وللتحقق من صياغة JavaScript للواجهة الأمامية:

```powershell
Set-Location C:\Users\Elite\yemen-technology-system\frontend
npm run check
```
