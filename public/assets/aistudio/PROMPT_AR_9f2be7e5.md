# البرومبت الجاهز — ترقية Fast-Code بتصميم Magic UI

> **طريقة الاستخدام:** انسخ النص من بداية «أنت مهندس…» حتى نهاية «صيغة التسليم» وأرسله للذكاء الاصطناعي، مع إرفاق مجلد `code` (أو نسخه داخل المشروع باسم `_upgrade_ref`). لا تبعث المشروع كاملًا؛ هذا المجلد يحتوي فقط الملفات المعدّلة والمضافة.

---

أنت مهندس واجهات أمامية خبير في Next.js وTailwind CSS وMotion، ومهمتك تنفيذ **ترقية بصرية محددة** لمشروع Fast-Code، وليس إعادة تصميمه من الصفر.

## 0. اقرأ أولًا — إلزامي

قبل كتابة أي سطر:

1. اقرأ `package.json`، `app/layout.tsx`، `app/page.tsx`، `app/globals.css`.
2. اقرأ كل مكوّنات `components/` الحالية، وخصوصًا: `Hero.tsx`، `Navbar.tsx`، `SplitShowcase.tsx`، `ProjectCard.tsx`، `TechCapabilities.tsx`، `ContactSection.tsx`، `Footer.tsx`، `FilterTabs.tsx`، `QuickPreviewModal.tsx`.
3. اقرأ `data/projects.ts` و`lib/utils.ts`.
4. شغّل المشروع أولًا وتأكد أنه يعمل قبل أي تعديل:

```bash
npm install
npm run dev
```

5. خذ لقطة شاشة مرجعية (Baseline) للصفحة قبل التعديل، واحتفظ بها للمقارنة.

## 1. المصدر الوحيد للحقيقة

- مجلد `_upgrade_ref/code` (أو المجلد الذي أرفقته مع هذا البرومبت) هو **المصدر الوحيد** للكود المطلوب.
- **لا** تعِد كتابة المكوّنات من الذاكرة، و**لا** تعتمد على إصدارات قديمة من Magic UI.
- انسخ الملفات كما هي، ثم عدّل فقط ما يلزم للتوافق مع المشروع.
- إذا كان المجلد غير موجود داخل المشروع، انسخه أولًا إلى جذر المشروع باسم `_upgrade_ref`.
- بعد انتهاء التنفيذ والتحقق، احذف مجلد `_upgrade_ref` حتى لا يبقى داخل المشروع.

### الملفات الجديدة (إضافة)

```
components/magic/aurora-text.tsx
components/magic/animated-shiny-text.tsx
components/magic/animated-grid-pattern.tsx
components/magic/marquee.tsx
components/magic/number-ticker.tsx
components/magic/blur-fade.tsx
components/magic/border-beam.tsx
components/magic/magic-card.tsx
components/magic/scroll-progress.tsx
components/magic/meteors.tsx
components/magic/orbiting-circles.tsx
components/magic/dot-pattern.tsx
components/StatsBand.tsx
```

### الملفات المستبدلة بالكامل

```
app/globals.css
app/page.tsx
components/Hero.tsx
components/Navbar.tsx
components/SplitShowcase.tsx
components/ProjectCard.tsx
components/TechCapabilities.tsx
components/ContactSection.tsx
components/Footer.tsx
```

### الملفات التي يُمنع لمسها

```
app/layout.tsx
data/projects.ts
components/FilterTabs.tsx
components/QuickPreviewModal.tsx
lib/utils.ts
next.config.ts
postcss.config.mjs
metadata.json
tsconfig.json
package.json  (إلا إذا كنت ستضيف حزمة — والمطلوب ألا تضيف)
```

## 2. سياق المشروع — لا تتجاوزه

- Next.js 15.5 مع App Router، React 19، TypeScript، Tailwind CSS v4.1.11.
- الحركة عبر `motion` v12 وتُستورد من `motion/react` فقط. **ممنوع** `framer-motion`.
- الخطوط: `Noto Kufi Arabic` للعناوين (`font-kufi`) و`Cairo` للنصوص (`font-cairo`) عبر `next/font/google` في `app/layout.tsx`.
- الموقع عربي بالكامل و`dir="rtl"` على `<html>`.
- الهوية الحالية: خلفية `#0A0A0A`، بنفسجي `#A855F7`، سماوي `#22D3EE`، ولمسة ذهبية `#FACC15` في قسم العرض فقط.
- alias `@/*` يشير إلى جذر المشروع. استخدم `@/components/...` و`@/lib/utils`.
- لا يوجد `components.json` ولا shadcn CLI. **لا** تشغّل `npx shadcn init` ولا `npx shadcn add`.

## 3. التبعيات — ممنوع إضافة أي حزمة

المشروع يملك بالفعل:

- `motion`
- `clsx`
- `tailwind-merge`
- `lucide-react`
- `class-variance-authority`

كل مكوّنات Magic UI المطلوبة مكتوبة بـ CSS وMotion فقط. إذا اقترح أي مكوّن حزمة جديدة، **لا تضفها**؛ استخدم النسخة الموجودة في `_upgrade_ref`.

## 4. استخدام Magic UI MCP (إن كان متاحًا)

إذا كانت أداة Magic UI MCP متصلة، استخدمها **فقط للتحقق** من أن المكوّنات مطابقة للإصدار الرسمي. الأسماء المطلوبة:

```
aurora-text
animated-shiny-text
animated-grid-pattern
marquee
number-ticker
blur-fade
border-beam
magic-card
scroll-progress
meteors
orbiting-circles
dot-pattern
```

مثال استدعاء:

```ts
const item = await tools.magicui.getRegistryItem({
  name: "aurora-text",
  includeSource: true,
});
```

المسار البديل الرسمي (فقط إذا كان الملف ناقصًا):

```
https://magicui.design/r/aurora-text.json
https://magicui.design/r/animated-shiny-text.json
https://magicui.design/r/animated-grid-pattern.json
https://magicui.design/r/marquee.json
https://magicui.design/r/number-ticker.json
https://magicui.design/r/blur-fade.json
https://magicui.design/r/border-beam.json
https://magicui.design/r/magic-card.json
https://magicui.design/r/scroll-progress.json
https://magicui.design/r/meteors.json
https://magicui.design/r/orbiting-circles.json
https://magicui.design/r/dot-pattern.json
```

عند النسخ من MCP أو من الروابط، غيّر الاستيراد إلى `@/lib/utils`، وأضف `'use client'` في أعلى كل مكوّن يستخدم hooks أو Motion، واحتفظ بالمكوّنات الموجودة في `_upgrade_ref` إن كانت متوافقة.

## 5. خطة التنفيذ بالترتيب الصارم

### 5.1 — `app/globals.css` (استبدال كامل)

- أضف في `@theme`:

```css
--color-background: #0a0a0a;
--color-border: rgba(255, 255, 255, 0.1);
```

- حافظ على إعدادات `html` و`body` والخطوط وشريط التمرير و`.glass-panel`.
- أضف keyframes والكلاسات:

```
aurora / animate-aurora
shiny-text / animate-shiny-text
marquee / marquee-vertical / animate-marquee / animate-marquee-vertical
meteor / animate-meteor
orbit / animate-orbit
pulse-glow / animate-pulse-glow
float / animate-float
```

- أضف `.no-scrollbar`.
- أضف `scroll-padding-top: 6rem` لأن الهيدر ثابت.
- أضف `@media (prefers-reduced-motion: reduce)` تعطّل كل الأنيميشن اللانهائي وتحوّل التمرير إلى `auto`.
- **لا** تحذف تعريفات `--font-kufi` أو `--font-cairo`.

**قبول:** `bg-background` يعمل، و`animate-aurora` يعمل، ولا توجد أخطاء CSS.

### 5.2 — مكوّنات `components/magic/*`

- انسخ الـ12 ملفًا كما هي.
- تأكد أن كل ملف يبدأ بـ `'use client';` عند استخدام React hooks أو Motion.
- تأكد أن الاستيراد `import { cn } from '@/lib/utils'`.
- لا تضف `next-themes` ولا أي مزوّد theme.
- `MagicCard` يعتمد على `--color-background` و`--color-border` من `globals.css`؛ لا تحذفهما.
- `BorderBeam` يستخدم `offsetPath` وTailwind v4 mask utilities؛ لا تستبدله بـ CSS قديم.
- `AnimatedGridPattern` و`DotPattern` يستخدمان `ResizeObserver`؛ أبقهما client components.

**قبول:** لا أخطاء TypeScript، وكل مكوّن يُصدّر باسمه الصحيح.

### 5.3 — `components/Hero.tsx` (استبدال كامل)

يجب أن يحتوي القسم الرئيسي على:

1. خلفية `AnimatedGridPattern` بقناع radial + `Meteors` + توهجات بنفسجية/سماوية.
2. شارة علوية تحافظ على النص الأصلي: «Fast-Code · حيث تلتقي السرعة والجمال · حلول ويب & ذكاء اصطناعي».
3. عنوان `h1` **بنفس النص الأصلي**: «أبني مواقع ويب ذكية وتطبيقات مدعومة بالذكاء الاصطناعي»، مع `AuroraText` على «وتطبيقات مدعومة» فقط.
4. فقرة **بنفس النص الأصلي**: «نطوّر منصات ويب فائقة السرعة، متاجر إلكترونية متقدمة، وحلول ذكاء اصطناعي مخصصة تلبي أعلى معايير الأداء وتمنح عملاءك تجربة استخدام استثنائية من اليوم الأول.»
5. زر أساسي **«استكشف التصاميم والمشاريع»** (onExploreClick) فيه `BorderBeam` وتأثير لمعان، وزر ثانوي **«تواصل معي»** (onContactClick).
6. سطر الثقة الأصلي: «سرعة فائقة (Score 98+)» / «كود نظيف بهيكلية Next.js الحديثة» / «دمج ذكي لنماذج AI التوليدية».
7. ثلاث إحصائيات `NumberTicker` **إضافة جديدة**: `120+`، `98%`، `0.38s`.
8. عمود بصري فيه `MagicCard` بشكل نافذة متصفح، وداخلها لوحة تحكم CSS (KPI + رسم بياني + آخر طلب).
9. `OrbitingCircles` حول المعاينة على الشاشات الكبيرة فقط.
10. بطاقتان عائمتان (`animate-float`) لقيم `+135%` و`0.38s`.
11. شريط `Marquee` سفلي للتقنيات.

**قيود:**

- حافظ على `id="top"` و`min-h-[92vh]`.
- حافظ على props: `onExploreClick` و`onContactClick`.
- **لا تغيّر نصوص الهيرو الأصلية** (الشارة، العنوان، الفقرة، أزرار CTA، سطر الثقة)؛ الترقية بصرية فقط مع السماح بإضافة صف الإحصائيات.
- لا تستخدم صورًا خارجية.
- لا تضع أكثر من 3 أنيميشنات لانهائية في نفسviewport (الشبكة + الشهب + المدار + الماركي مقبولة لأنها خفيفة CSS).
- استخدم ألوان المشروع فقط.

**قبول:** يظهر الهيرو كاملًا على 375px بدون تمرير أفقي، والأزرار تعمل.

### 5.4 — `components/Navbar.tsx` (استبدال كامل)

- أبقِ `onContactClick` كما هو.
- أضف تتبع القسم النشط عبر `IntersectionObserver` وتحت الخط المتدرج باستخدام `layoutId`.
- اجعل الهيدر شريطًا عائمًا عند التمرير (`backdrop-blur` + border) وشفافًا في الأعلى.
- حافظ على كل روابط `NAV_LINKS` ونفس الـ IDs، وعلى نص زر CTA «ابدأ مشروعك الآن».
- أظهر روابط سطح المكتب من `md` (`md:flex`) وأخفِ زر القائمة من `md` (`md:hidden`) للحفاظ على سلوك النسخة الأصلية.
- قائمة الجوال عبر `AnimatePresence` مع إغلاق عند اختيار رابط.
- زر CTA متدرج.

**قبول:** كل رابط ينقل للقسم الصحيح، والقائمة تفتح وتغلق، والـ active state يتغير.

### 5.5 — `components/SplitShowcase.tsx` (استبدال كامل)

- أبقِ `id="showcase"` والخلفية البيضاء والتباين.
- أبقِ props: `onExploreTemplates` و`onSelectCategory`.
- أبقِ البطاقات الثلاث ونفس نصوصها ووظائفها.
- أضف `DotPattern` خفيف و`OrbitingCircles` خلف البطاقات على `xl` فقط.
- غلّف اللوحة بـ`MagicCard` وأضف `BorderBeam` للبطاقة الوسطى.
- استخدم `BlurFade` للظهور المتدرج للنص واللوحة.
- أضف شارة عائمة `Lighthouse 99`.
- لا تغيّر زر «استعرض التصاميم الجاهزة» أو دائرة السهم الصفراء.

**قبول:** الضغط على أي بطاقة يفلتر المشاريع بالتصنيف الصحيح.

### 5.6 — `app/page.tsx` (استبدال كامل)

- أبقِ **كل** المنطق الحالي: `projectCounts`، `filteredProjects`، فتح/إغلاق المودال، `handleRequestSimilar`، `prefilledDesign`، التمرير للأقسام.
- أضف `<ScrollProgress />` أعلى الصفحة.
- أضف `<StatsBand />` بعد قسم المشاريع وقبل `TechCapabilities`.
- مرّر `featured={project.id === 'nextstore-ai'}` إلى `ProjectCard`.
- استبدل نص شارة قسم المشاريع بـ`AnimatedShinyText` مع الحفاظ على النص.
- لا تحذف `AnimatePresence` أو `motion.div layout`.

**قبول:** الفلترة والمودال و«اطلب تصميم مشابه» تعمل كما كانت.

### 5.7 — `components/ProjectCard.tsx` (استبدال كامل)

- أبقِ كل الأزرار والبيانات.
- أضف prop اختياري `featured?: boolean`.
- أضف spotlight يتبع المؤشر عبر CSS variables `--spot-x` و`--spot-y`.
- أضف `BorderBeam` للبطاقة المميزة فقط.
- أضف شارة «مميز» بجانب التصنيف عند `featured`.
- أضف `relative z-10` للهيدر والمحتوى حتى يعمل الـ spotlight خلفهما.
- لا تغيّر منطق `onQuickPreview` أو `onRequestSimilar`.

**قبول:** البطاقة الأولى فيها border beam، وكل بطاقة فيها spotlight عند التحويم.

### 5.8 — `components/TechCapabilities.tsx` (استبدال كامل)

- حوّل الشبكة إلى **Bento Grid** من 4 بطاقات:
  - بطاقة AI كبيرة (4 أعمدة) فيها محادثة Gemini مصغّرة.
  - بطاقة السرعة (عمودان) فيها `NumberTicker` بقيمة `0.38s`.
  - بطاقة RTL (عمودان) فيها حرف «ع» كبير وخافت.
  - بطاقة الأمان والدفع (4 أعمدة) فيها شرائح Apple Pay / مدى / Stripe.
- استخدم `MagicCard` و`BlurFade` و`BorderBeam` للبطاقة الأولى.
- حافظ على النصوص الأصلية للعناوين والأوصاف.
- لا تضف صورًا.

**قبول:** البطاقات متساوية الارتفاع في كل صف، والنصوص كاملة.

### 5.9 — `components/StatsBand.tsx` (ملف جديد)

- قسم إحصائيات على خلفية `DotPattern` مع 4 أرقام:
  - `120+` مشروع منجز
  - `98%` رضا العملاء
  - `0.38s` متوسط التحميل
  - `24h` أقصى وقت رد
- استخدم `NumberTicker` و`BlurFade`.
- لا تجعل الأرقام تتحرك إلا عند دخولها الشاشة (السلوك الافتراضي للمكوّن).

### 5.10 — `components/ContactSection.tsx` (استبدال بالنسخة المرفقة)

- **حافظ على كل المنطق**: الحالة، التحقق، الإرسال، `prefilledDesign`، رسالة النجاح، واتساب.
- أضف `DotPattern` لخلفية القسم.
- غلّف كارت النموذج بـ`MagicCard` بخلفية `#121216`.
- أضف `animate-pulse-glow` لزر الإرسال مع تعطيله عند `disabled`.
- لا تغيّر `id="contact"`.
- لا تحذف روابط التواصل الاجتماعي.

**قبول:** إرسال النموذج يعرض رسالة النجاح، والزر يتوقف أثناء الإرسال.

### 5.11 — `components/Footer.tsx` (استبدال كامل)

- أبقِ الشعار والروابط وزر العودة للأعلى والسنة.
- أضف كلمة `FAST-CODE` عملاقة بخلفية `AuroraText` وشفافية منخفضة (6-8%)، مع `aria-hidden` و`overflow-hidden`.
- اجعل `scrollToTop` يحترم `prefers-reduced-motion`.
- لا تضع رابط GitHub/LinkedIn في الفوتر (موجودة في Contact).

## 6. قواعد التصميم — لا تخرج عنها

- **اللوحة:** `#0A0A0A` خلفية، `#F3F4F6` نص، `#A855F7` أساسي، `#22D3EE` ثانوي، `#FACC15` لمسة واحدة فقط في قسم العرض.
- **الخطوط:** Kufi للعناوين والأزرار، Cairo للنصوص والفقرات.
- **المسافات:** استخدم مقياس 4/8px، و`max-w-7xl`، و`px-4 sm:px-6 lg:px-8`.
- **الحواف:** `rounded-xl` للأزرار، `rounded-2xl` للبطاقات الصغيرة، `rounded-3xl` للكروت الكبيرة.
- **الظلال:** ظلال سوداء ناعمة + توهج بنفسجي/سماوي خفيف، بدون مبالغة.
- **الحركة:** مدة 0.4-0.8s، easing `[0.22,1,0.36,1]` أو `easeOut`، وتكرار لانهائي فقط للخلفيات الخفيفة.
- **العربية:** لا تكتب نصًا إنجليزيًا داخل الفقرات العربية إلا لأسماء التقنيات.
- **RTL:** استخدم `text-right` و`mr-auto`/`ml-auto` بحذر، وتأكد من اتجاه الأزرار والأسهم.

## 7. ممنوعات صارمة

1. ممنوع حذف أي قسم أو زر أو رابط أو نص عربي موجود.
2. ممنوع تغيير `data/projects.ts` أو ترتيب المشاريع أو تصنيفاتها.
3. ممنوع تغيير منطق الفلترة أو المودال أو نموذج التواصل.
4. ممنوع إضافة `three.js` أو WebGL أو فيديو أو صور خارجية.
5. ممنوع إضافة أي حزمة npm جديدة.
6. ممنوع تشغيل `shadcn init` أو تعديل `components.json` (غير موجود أصلًا).
7. ممنوع `any` أو `@ts-ignore` أو `eslint-disable` أو `console.log`.
8. ممنوع `!important` خارج كتلة `prefers-reduced-motion` الموجودة في `globals.css`.
9. ممنوع تغيير `id` الخاص بالأقسام: `top`, `showcase`, `projects`, `tech`, `contact`.
10. ممنوع تغيير تواقيع الـ props أو حذف أي منها.
11. ممنوع استخدام `framer-motion`؛ استخدم `motion/react`.
12. ممنوع أنيميشن لانهائي لا يتوقف مع `prefers-reduced-motion`.
13. ممنوع كسر التمرير الأفقي على 375px.
14. ممنوع تغيير `app/layout.tsx` أو الخطوط أو `metadata`.
15. ممنوع ترك مجلد `_upgrade_ref` داخل المشروع بعد الانتهاء.

## 8. التحقق الإلزامي

بعد كل مرحلة، ثم في النهاية:

```bash
npm run build
npm run lint
npx tsc --noEmit
```

- يجب أن ينجح `npm run build` بدون أخطاء.
- يجب ألا يضيف `npm run lint` أخطاء جديدة (التحذيرات القديمة مقبولة).
- يجب أن ينجح `npx tsc --noEmit`.

### اختبار يدوي

- [ ] الصفحة تعمل على `http://localhost:3000` بدون أخطاء Console.
- [ ] الهيدر شفاف في الأعلى، ويصبح عائمًا عند التمرير.
- [ ] روابط الهيدر تنقل للأقسام وتُظهر active state.
- [ ] قائمة الجوال تفتح وتغلق وتغلق عند اختيار رابط.
- [ ] Hero: يظهر العنوان والـ aurora والعدادات والماركي.
- [ ] زر «استكشف التصاميم والمشاريع» ينقل لقسم المشاريع.
- [ ] زر «تواصل معي» ينقل لقسم التواصل.
- [ ] Showcase: البطاقات الثلاث تعمل وتفلتر المشاريع.
- [ ] الفلاتر تعمل، وعدد المشاريع يتغير.
- [ ] «معاينة سريعة» تفتح المودال وتغلقه.
- [ ] «اطلب تصميم مشابه» يملأ النموذج وينقل للتواصل.
- [ ] النموذج يتحقق من الحقول ويعرض رسالة النجاح.
- [ ] StatsBand يظهر الأرقام عند التمرير.
- [ ] Tech Bento يعرض البطاقات الأربع كاملة.
- [ ] Footer يعرض الكلمة العملاقة وزر العودة للأعلى.
- [ ] لا يوجد تمرير أفقي على 375px / 768px / 1440px.
- [ ] مع `prefers-reduced-motion: reduce` تتوقف الحركات اللانهائية.

### لقطات الشاشة المطلوبة

- Desktop: `1440×900`
- Tablet: `768×1024`
- Mobile: `375×812`

## 9. معايير القبول النهائية

- [ ] الترقية تبدو **مبهجة بصريًا** وليست مزدحمة: لا أكثر من تركيز بصري واحد في كل شاشة.
- [ ] الهوية البنفسجية/السماوية محفوظة، والعربية RTL سليمة.
- [ ] كل الوظائف القديمة تعمل حرفيًا كما كانت.
- [ ] `npm run build` ناجح.
- [ ] لا أخطاء TypeScript.
- [ ] لا صور أو حزم جديدة.
- [ ] الأداء لا ينهار: لا حركات JS لانهائية على عناصر كثيرة.
- [ ] التصميم متجاوب من 375px إلى 1440px.
- [ ] جميع الأزرار والروابط قابلة للوصول بالكيبورد وواضحة التركيز.
- [ ] لا يوجد محتوى إنجليزي غير مبرر داخل النصوص العربية.

## 10. صيغة التسليم

سلّم النتيجة بهذا الشكل:

1. **ملخص تنفيذي** من 5 أسطر: ماذا تغيّر ولماذا.
2. **جدول الملفات**: جديد / معدّل / محذوف (لا تحذف).
3. **نتائج الأوامر**: `npm run build` و`npm run lint` و`npx tsc --noEmit`.
4. **لقطات الشاشة الثلاث**.
5. **قائمة الاختبارات اليدوية** التي نفذتها.
6. **أي انحراف عن البرومبت** مع السبب (يُفضّل ألا يوجد).

إذا فشل البناء، أصلح الخطأ ولا تحذف ميزة للنجاح. إذا تعارض الكود المرفق مع إصدار حزمة، اختر الحل الأقل تغييرًا ووثّقه.

---

**ابدأ الآن بقراءة الملفات، ثم نفّذ. لا تسأل عن تفاصيل موجودة في المشروع.**
