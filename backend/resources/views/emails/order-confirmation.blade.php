<!doctype html>
<html lang="ar" dir="rtl">
<body style="margin:0;background:#f5f7fb;font-family:Tahoma,Arial,sans-serif;color:#172033;">
    <table width="100%" cellspacing="0" cellpadding="0" style="padding:24px;">
        <tr>
            <td align="center">
                <table width="620" cellspacing="0" cellpadding="0" style="max-width:620px;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #d9e5f5;">
                    <tr>
                        <td style="padding:24px;background:#2563eb;color:#fff;">
                            <h1 style="margin:0;font-size:22px;">{{ $isAdmin ? 'طلب متجر جديد' : 'تأكيد الطلب' }}</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:24px;">
                            <p style="margin-top:0;">
                                {{ $isAdmin ? 'تم إنشاء طلب جديد من المتجر.' : 'شكرًا لك، تم تأكيد طلبك بنجاح.' }}
                            </p>
                            <p><strong>رقم الطلب:</strong> #{{ $order->id }}</p>
                            <p><strong>العميل:</strong> {{ $order->user?->name }} ({{ $order->user?->email }})</p>
                            <p><strong>المستلم:</strong> {{ $order->address?->recipient_name }}</p>
                            <p><strong>الهاتف:</strong> {{ $order->address?->phone }}</p>
                            <p><strong>العنوان:</strong> {{ $order->address?->city }} - {{ $order->address?->district }} - {{ $order->address?->address_line }}</p>
                            <p><strong>طريقة الدفع:</strong> {{ $order->payment?->payment_method === 'bank_transfer' ? 'تحويل بنكي' : 'الدفع عند الاستلام' }}</p>
                            <h2 style="font-size:16px;margin:20px 0 8px;">المنتجات</h2>
                            <table width="100%" cellspacing="0" cellpadding="8" style="border-collapse:collapse;">
                                @foreach($order->items as $item)
                                    <tr>
                                        <td style="border-bottom:1px solid #e5e9f1;">{{ $item->product?->name }}</td>
                                        <td align="center" style="border-bottom:1px solid #e5e9f1;">× {{ $item->quantity }}</td>
                                        <td align="left" style="border-bottom:1px solid #e5e9f1;">{{ number_format((float) $item->price * $item->quantity, 2) }} ر.ي</td>
                                    </tr>
                                @endforeach
                            </table>
                            @if((float) ($order->discount_amount ?? 0) > 0)
                                <p><strong>الخصم:</strong> {{ number_format((float) $order->discount_amount, 2) }} ر.ي</p>
                            @endif
                            @if((float) ($order->tax_amount ?? 0) > 0)
                                <p><strong>الضريبة:</strong> {{ number_format((float) $order->tax_amount, 2) }} ر.ي</p>
                            @endif
                            <p style="margin-top:18px;font-size:18px;"><strong>الإجمالي:</strong> {{ number_format((float) $order->total, 2) }} ر.ي</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
