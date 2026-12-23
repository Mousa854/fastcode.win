# إعداد Firebase وCloudflare لمشروع fastcode.win

## 1. مصدر الحقيقة الوحيد (Single Source of Truth)
- جميع طلبات المشاريع من `components/ContactSection.tsx` تُحفظ مباشرة في **Cloud Firestore** ضمن المجموعة `submissions/{submissionId}` على قاعدة البيانات المحددة في `firebase-applet-config.json`:
  - `projectId`: `boreal-air-rg02f`
  - `firestoreDatabaseId`: `ai-studio-fastcodewinorgin-4d24f83a-6b38-4631-b755-df77634c6a91`
- لوحة الإدارة (`components/SecretAdminModal.tsx`) تقرأ وتحدّث وتحذف مباشرة من Firestore عبر `onSnapshot` (للبث الفوري على الإنتاج و`localhost`) و`getDocs` (للتحديث والتصدير).
- مسار `/api/submissions` متوقف في بيئة الإنتاج (`410 Gone`) ومحصور بالتطوير فقط مع التحقق من نجاح الكتابة الفعلية على القرص، ولا تعتمد عليه الواجهة.

## 2. مصادقة الإدارة (Firebase Auth)
- تم استبدال رمز المرور الثابت في الواجهة بتسجيل الدخول الفعلي عبر **Google Sign-In (Firebase Authentication)** ومطابقة البريد الإداري المعتمد (`NEXT_PUBLIC_ADMIN_EMAIL`, الافتراضي `ahmadhanbal2005@gmail.com`) أو مستند `/admins/{uid}` في Firestore.
- **خطوة مطلوبة في لوحة تحكم Firebase Console لمشروع `boreal-air-rg02f`**:
  1. تأكد من تفعيل **Google** ضمن `Authentication → Sign-in method`.
  2. أضف النطاقات التالية ضمن `Authentication → Settings → Authorized domains`:
     - `fastcode.win`
     - `www.fastcode.win`
     - `localhost`
     - نطاق الـ Worker الخاص بـ Cloudflare (`*.workers.dev`)

## 3. قواعد الأمان (`firestore.rules`) والنشر
- `create` في `/submissions/{submissionId}` متاح للزوار مع التحقق الصارم من أسماء الحقول (`hasAll` / `hasOnly`)، الأنواع، الأطوال، `requestType` ضمن القيم الثلاث، `status == 'جديد'`، و`createdAt == request.time`.
- `get`, `list`, `update`, `delete` محصورة بالأدمن الموثّق فقط (`isAdmin()`).
- لنشر القواعد يدوياً عبر Firebase CLI:
  ```bash
  npx firebase deploy --only firestore:rules --project boreal-air-rg02f
  ```

## 4. المرفقات (اللوجو والتسجيل الصوتي) وحد الـ 1MiB
- يتم ضغط الشعار تلقائياً بصيغة WebP/JPEG (`lib/image.ts`) وضغط التسجيل الصوتي بمعدل بت منخفض (`16 kbps` بحد أقصى 3 دقائق) مع فحص الحجم الكلي للمستند قبل الإرسال (`< 880 KB`).
- عند تجاوز الحد أو تعذر الاتصال (مع مهلة `15` ثانية)، لا يتم إسقاط المرفقات بصمت، بل تظهر رسالة خطأ عربية واضحة للزائر مع زر تواصل مباشر عبر واتساب.

## 5. التحقق والنشر على Cloudflare Workers
```bash
npm run lint
npm run build
npm run deploy
```
> ملاحظة: تأكد أن اسم الـ Worker في `wrangler.jsonc` يطابق اسم المشروع في Cloudflare Dashboard (`fastcode-win` أو `fastcode-orginal123` حسب إعدادك).

### قائمة التحقق اليدوي بين الإنتاج وlocalhost:
1. افتح الموقع المنشور من متصفح/جهاز آخر وأرسل طلباً (مع شعار وتسجيل صوتي).
2. تأكد من ظهور رسالة النجاح فقط بعد اكتمال الحفظ السحابي.
3. افتح `http://localhost:3000` (اضغط ثلاث مرات لفتح لوحة الإدارة) وسجّل الدخول بحساب Google المعتمد.
4. تحقق من ظهور الطلب فوراً عبر `onSnapshot`، وبقائه بعد تحديث الصفحة، وتشغيل الصوت ومعاينة اللوجو، وتجربة تحديث الحالة والتصدير والحذف.
