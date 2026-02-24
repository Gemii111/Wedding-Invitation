# نشر المشروع على Vercel

## الطريقة 1: من الموقع (الأسهل)

1. ادخل على [vercel.com](https://vercel.com) وسجّل دخول بحسابك (أو أنشئ حساب).
2. اضغط **Add New** → **Project**.
3. اختر **Import Git Repository** وربط حساب GitHub إذا لم يكن مربوطاً.
4. اختر الريبو: **Gemii111/Wedding-Invitation**.
5. اضغط **Import**.
6. Vercel يكتشف Next.js تلقائياً — لا تغيّر الإعدادات إلا إذا احتجت.
7. اضغط **Deploy** وانتظر حتى ينتهي البناء.

بعد النشر سيعطيك Vercel رابط مثل:  
`https://wedding-invitation-xxxx.vercel.app`

## الطريقة 2: من الطرفية (Vercel CLI)

```bash
# تثبيت Vercel CLI مرة واحدة
npm i -g vercel

# من داخل مجلد المشروع
cd c:\Users\khaled\Desktop\wedding-invitation
vercel
```

اتبع التعليمات (تسجيل الدخول أول مرة، ربط المشروع).  
لنشر تحديثات لاحقة: نفّذ `vercel --prod` من نفس المجلد.

## ملاحظات

- المشروع مبني على **Next.js** وVercel يدعمه افتراضياً.
- أي push على فرع `main` في GitHub يمكن ربطه بـ **Auto-Deploy** من إعدادات المشروع في Vercel.
