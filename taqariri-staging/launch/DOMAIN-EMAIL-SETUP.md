# إعداد النطاق والبريد الرسمي

## النطاق

1. أضف النطاق أو النطاق الفرعي إلى Cloudflare Worker من حساب المالك.
2. أنشئ DNS المطلوب كما تعرضه Cloudflare، وفعّل HTTPS.
3. اضبط متغير Worker السري/الإعدادي:

```text
PUBLIC_ORIGIN=https://app.example.sa
```

يستخدم Worker هذا العنوان لروابط التحقق، روابط استعادة كلمة المرور، وعودة الدفع. لا تعتمد على إخفاء النسخة التجريبية بـ `noindex` كوسيلة حماية.

## البريد

1. أضف نطاق الإرسال إلى Resend.
2. انسخ سجلات SPF وDKIM التي يعرضها Resend إلى DNS، ثم أضف DMARC بسياسة مراقبة أولية وراجع التقارير قبل التشديد.
3. بعد تحقق النطاق، اضبط القيم التالية في بيئة staging أولًا:

```text
AUTH_ENABLED=1
RESEND_API_KEY=<secret>
RESEND_FROM=تقاريري <no-reply@app.example.sa>
RESEND_REPLY_TO=support@app.example.sa
AUTH_RATE_SECRET=<random-secret-at-least-32-characters>
```

لا تُحفظ المفاتيح في Git أو JavaScript أو ملفات عامة. اختبر التسجيل، التحقق، واستعادة كلمة المرور بحسابات اختبار فقط، ثم راقب سجلات فشل الرسائل قبل أي إطلاق.
