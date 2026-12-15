# برومبت جاهز لـ Google AI Studio — إصلاح التجاوب الكامل لموقع Fast-Code
### من 320px حتى شاشات 4K، بدون تغيير الهوية أو الوظائف

> **طريقة الاستخدام:** افتح مشروع Fast-Code في Google AI Studio (وضع Build، والملفات موجودة في المحرر)، ثم أرسل النص الواقع بين «بداية البرومبت» و«نهاية البرومبت» كرسالة واحدة.
>
> إذا كنت تستخدم وضع المحادثة فقط (Chat) ولا يملك النموذج صلاحية قراءة الملفات، أرفق مع الرسالة الملفات التالية فقط (وليس `node_modules`):
> `app/globals.css`، `app/layout.tsx`، `app/page.tsx`، وجميع ملفات `components/` و`components/magic/`.
>
> **مهم:** هذا البرومبت مخصص للتخطيط والاستجابة فقط، مع الحفاظ على كل النصوص والألوان والحركات والوظائف الحالية.

---

## بداية البرومبت

أنت مهندس واجهات أمامية Senior متخصص في **Responsive Web Design** و**RTL**، وخبير في **Next.js 15 / React 19 / TypeScript / Tailwind CSS v4 / Motion**. مهمتك تنفيذ إصلاح شامل لتجاوب موقع **Fast-Code** الحالي، ليصبح متوازنًا وسليمًا من شاشات **320px** حتى شاشات **4K (3840px)**، دون تغيير الهوية البصرية أو المحتوى أو الوظائف.

### 0. اقرأ أولًا — إلزامي

قبل كتابة أي سطر:

1. اقرأ `package.json`، `app/layout.tsx`، `app/page.tsx`، `app/globals.css`.
2. اقرأ كل المكوّنات المستخدمة فعليًا:
   `components/Navbar.tsx`، `components/Hero.tsx`، `components/GlassGoalsMarquee.tsx`، `components/GlassCard.tsx`، `components/SplitShowcase.tsx`، `components/ShowcaseFloatingIcons.tsx`، `components/MissionVisionSection.tsx`، `components/NeonLaserBackground.tsx`، `components/ContactSection.tsx`، `components/Footer.tsx`، و`components/magic/*`.
3. اقرأ أيضًا المكوّنات الموجودة لكن غير المستوردة في `app/page.tsx` الحالي:
   `FilterTabs.tsx`، `ProjectCard.tsx`، `QuickPreviewModal.tsx`، `StatsBand.tsx`، `TechCapabilities.tsx`.
   **لا تضفها إلى الصفحة**؛ عدّلها فقط إذا كانت مستخدمة في نسخة المشروع التي تعمل عليها.
4. شغّل المشروع قبل التعديل:
   ```bash
   npm install
   npm run dev
   ```
5. خذ لقطة شاشة مرجعية (Baseline) على عرض 1440px، واحتفظ بها للمقارنة البصرية.
6. لا تبدأ بإعادة كتابة المكوّنات من الذاكرة. عدّل الملفات الفعلية الموجودة في المشروع.

### 1. التشخيص — لماذا يتكسّر التصميم حاليًا؟

**على الجوال والتابلت:**

- توجد عناصر بعرض ثابت لا يتقلّص، وأهمها بطاقة المعاينة الوسطى في `SplitShowcase` (`w-64` = 256px) داخل حاوية يبلغ صافي عرضها عند 320px نحو 248px فقط، فتُقصّ البطاقة أفقيًا.
- شريط روابط الفوتر `flex items-center gap-6` لا يسمح بالالتفاف؛ مجموع عرض الروابط الأربعة عند 320px يتجاوز عرض الشاشة، فيُقصّ الشريط أو يسبب تجاوزًا.
- `body { overflow-x: hidden }` يخفي الأعراض بدل معالجة أسبابها، ويمنع اكتشاف التجاوزات.
- أحجام النصوص والمسافات ثابتة (`text-xs`, `text-3xl`, `p-6`, `py-20`)، ولا تتكيّف مع صغر الشاشة.
- نقاط توقف `sm` تُستخدم مبكرًا لإنشاء 3 أعمدة عند 640px، فتضيق البطاقات العربية وتصبح غير مريحة.
- أهداف اللمس كثيرة وصغيرة: أزرار أيقونات 36px، روابط تنقل بارتفاع 32px، روابط فوتر 12px، وأزرار داخل بطاقات المشاريع 36px تقريبًا.
- حقول النموذج تستخدم `text-sm` (14px)، فيقوم iOS بتكبير الصفحة تلقائيًا عند التركيز على الحقل.
- الهيرو يستخدم `min-h-[92vh]` مع 3 بطاقات زجاجية مكدّسة على الجوال، فيصبح أطول بكثير من الشاشة ويسبب قفزات مع شريط عنوان المتصفح.
- توهجات خلفية بعروض ثابتة كبيرة (`w-[700px]`, `w-[800px]`, `w-[560px]`) تُقصّ أو تُصغّر بشكل غير متناسق.

**على الشاشات الكبيرة والتلفزيونات:**

- عرض المحتوى غير موحّد: الهيدر والهيرو والعرض والفوتر على `max-w-7xl` (1280px)، قسم الرسالة على `max-w-6xl` (1152px)، نموذج التواصل على `max-w-4xl` (896px)، وشريط البطاقات على `max-w-5xl` (1024px). هذا يخلق محاذاة بصرية غير متسقة على 1440px وما فوق.
- لا توجد قواعد خاصة بالشاشات الكبيرة: أحجام الخطوط ثابتة، والمسافات الرأسية ثابتة، فتبدو البطاقات كبيرة وفارغة والنصوص صغيرة على 4K.
- شبكات الأعمدة الثابتة (3 أو 4 أعمدة) تجعل البطاقات تتمدد أفقيًا مع محتوى قليل داخلها، فتفقد التسلسل البصري.
- لا توجد حماية صريحة من تمدد الأقسام الاستثنائي عند غياب `max-width` في أي قسم جديد.

### 2. الهدف وقواعد القبول الصارمة

بعد الانتهاء يجب أن تتحقق كل النقاط التالية:

1. **صفر تمرير أفقي** على كل العروض من 320px إلى 3840px: `document.documentElement.scrollWidth <= window.innerWidth`.
2. **حاوية موحّدة** بحد أقصى **1440px**، مع حاويات داخلية 1200px و1024px حسب نوع المحتوى.
3. **لا يتمدد أي قسم أو بطاقة بلا نهاية** على 1440px أو 1920px أو 3840px.
4. **النصوص قابلة للقراءة** على 320px، وتكبر بسلاسة حتى 4K باستخدام `clamp()`.
5. **كل عنصر تفاعلي** (زر، رابط، أيقونة قابلة للنقر، حقل) له هدف لمس لا يقل عن **44×44px** على الشاشات اللمسية.
6. **حقول الإدخال** بخط **16px على الجوال** لمنع التكبير التلقائي في iOS.
7. **الصور والفيديو** لا تتجاوز العرض: `max-width: 100%; height: auto;`.
8. **التصميم RTL** بالكامل، مع استخدام الخصائص المنطقية (`margin-inline`, `padding-inline`, `inset-inline`) حيث يلزم.
9. **لا تغيير** في الألوان، الخطوط، النصوص العربية، ترتيب الأقسام، الحركات، منطق النموذج، أو روابط التنقل.
10. **لا إضافة أي حزمة جديدة** ولا تغيير في `package.json`.

### 3. قيود تقنية غير قابلة للتفاوض

- استخدم **Tailwind CSS v4** أولًا، وأضف CSS عامًا فقط لما لا يصلح له Tailwind (الحاوية، الطباعة السائلة، الحماية العامة).
- لا تستخدم `!important` إلا داخل `prefers-reduced-motion`.
- لا تستخدم `zoom` ولا `transform: scale()` لتكييف الصفحة بالكامل.
- لا تستخدم `100vw` لعرض كامل (يسبب تمريرًا أفقيًا بسبب شريط التمرير)؛ استخدم `w-full`.
- لا تستخدم `vh` وحدها لارتفاعات الشاشة؛ استخدم `svh` مع بديل مناسب، مثل `min-h-screen supports-[height:100svh]:min-h-[100svh]`.
- أصلح سبب التجاوز أولًا، ثم استخدم `overflow-x: clip` على `body` كحماية أخيرة فقط.
- أضف `min-w-0` لأبناء Flex/Grid الذين يحتاجون التقلّص، خصوصًا النصوص الطويلة.
- لا تخفِ محتوى أساسيًا (`hidden`) على الجوال لمجرد حل مشكلة تخطيط؛ أعد ترتيبه بدل حذفه.
- حافظ على `'use client'` في كل مكوّن يستخدم Hooks أو Motion.
- لا تغيّر بنية الاستيراد `motion/react` ولا alias `@/`.
- لا تلمس `components/magic/*` إلا إذا كان التعديل ضروريًا للتجاوب (مثل إخفاء زخرفة على الجوال)؛ حافظ على سلوكها.

### 4. نظام التصميم المتجاوب — أضفه إلى `app/globals.css`

#### 4.1 توسيع `@theme` الموجود

أضف هذه المتغيرات **داخل كتلة `@theme` الحالية** (لا تنشئ كتلة ثانية مكررة)، واحتفظ بالمتغيرات الحالية:

```css
  /* نقاط توقف إضافية */
  --breakpoint-xs: 30rem;      /* 480px */

  /* حاويات الموقع */
  --container-page: 90rem;     /* 1440px */
  --container-content: 75rem;  /* 1200px */
  --container-form: 64rem;     /* 1024px */
```

#### 4.2 قواعد الأساس (Base)

أضف/حدّث داخل `@layer base`:

```css
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 6rem;
    direction: rtl;
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  body {
    background-color: #0a0a0a;
    color: #f3f4f6;
    font-family: var(--font-cairo), system-ui, -apple-system, BlinkMacSystemFont,
      "Segoe UI", Roboto, sans-serif;
    width: 100%;
    max-width: 100%;
    overflow-x: hidden; /* بديل قديم */
    overflow-x: clip;   /* الحماية الحديثة */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* لا تسمح لأي وسائط بتجاوز الحاوية */
  img,
  video,
  iframe,
  canvas {
    max-width: 100%;
  }

  img,
  video {
    height: auto;
  }

  h1,
  h2,
  h3,
  h4 {
    text-wrap: balance;
  }

  p,
  li {
    text-wrap: pretty;
  }

  input,
  select,
  textarea,
  button {
    font: inherit;
  }

  :where(a, button, [role="button"], input, select, textarea) {
    touch-action: manipulation;
  }
```

#### 4.3 الحاويات والطباعة السائلة (CSS عام)

أضف هذه الكلاسات **بعد** `@layer base` (خارج أي layer حتى لا تتعارض مع utilities):

```css
/* ============================================================
   Responsive Shells — 320px → 4K
   ============================================================ */

.page-shell {
  width: 100%;
  max-width: 90rem; /* 1440px */
  margin-inline: auto;
  padding-inline: clamp(1rem, 4vw, 3rem);
}

.content-shell {
  width: 100%;
  max-width: 75rem; /* 1200px */
  margin-inline: auto;
}

.form-shell {
  width: 100%;
  max-width: 64rem; /* 1024px */
  margin-inline: auto;
}

.section-y {
  padding-block: clamp(4rem, 7vw, 7rem);
}

/* الطباعة السائلة */
.fluid-h1 {
  font-size: clamp(2rem, 1.17rem + 3.6vw, 4.25rem);
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.fluid-h2 {
  font-size: clamp(1.6rem, 1.14rem + 1.8vw, 3rem);
  line-height: 1.35;
}

.fluid-h3 {
  font-size: clamp(1.15rem, 0.98rem + 0.7vw, 1.6rem);
  line-height: 1.45;
}

.fluid-lead {
  font-size: clamp(1rem, 0.95rem + 0.35vw, 1.25rem);
  line-height: 1.85;
}

.fluid-body {
  font-size: clamp(0.9375rem, 0.9rem + 0.2vw, 1.0625rem);
  line-height: 1.8;
}

.fluid-small {
  font-size: clamp(0.8125rem, 0.79rem + 0.1vw, 0.9375rem);
  line-height: 1.7;
}

.fluid-card-title {
  font-size: clamp(1.25rem, 1.05rem + 0.8vw, 1.65rem);
  line-height: 1.4;
}

.fluid-stat {
  font-size: clamp(2rem, 1.6rem + 1.4vw, 2.5rem);
  line-height: 1.2;
}

/* أهداف اللمس */
.touch-target {
  min-width: 2.75rem; /* 44px */
  min-height: 2.75rem;
}

/* مساحة آمنة لأجهزة iPhone */
.safe-bottom {
  padding-bottom: max(1rem, env(safe-area-inset-bottom));
}

/* على التلفزيونات: المحتوى يبقى 1440px، لكن الإيقاع الرأسي يتنفس أكثر */
@media (min-width: 1920px) {
  .section-y {
    padding-block: 7.5rem;
  }

  .tv-card-pad {
    padding: 2.25rem;
  }
}
```

**ملاحظة:** لا تحذف أي keyframes أو کلاسات Glass/Magic الموجودة في `globals.css`. أضف الجديد فقط.

### 5. خريطة نقاط التوقف (Breakpoints)

| الاسم | العرض | الاستخدام |
|---|---|---|
| base | 320–479px | عمود واحد، حشوات 16px، خطوط 15–32px، أزرار 44px+ |
| `xs` | 480px | عمودان للبطاقات الصغيرة، بدء تكبير العناوين |
| `sm` | 640px | حشوات أوسع، أزرار أفقية، عمودان للنماذج فقط عند الحاجة |
| `md` | 768px | قائمة سطح المكتب، عمودان للشبكات الرئيسية، إخفاء زخارف الجوال الثقيلة |
| `lg` | 1024px | 3 أعمدة، بطاقات المعاينة الجانبية، أحجام سطح المكتب |
| `xl` | 1280px | تقسيم العرض النصي/البصري 5/7، عناصر مدارية |
| `2xl` | 1536px | تحسين المسافات فقط، بدون تمدد الحاوية |
| TV | 1920px | تثبيت الحاوية عند 1440px، زيادة الإيقاع الرأسي |
| Ultra | 2560–3840px | نفس الحاوية 1440px بلا أي تمدد إضافي |

**القاعدة الذهبية:** لا تستخدم `sm:` لإنشاء 3 أعمدة. استخدم `md:` أو `lg:` حسب المساحة الفعلية.

### 6. التنفيذ ملفًا بملف — استبدل القيم لا التصميم

> في كل ملف: احتفظ بكل النصوص والوظائف والحركات. استبدل كلاسات التخطيط والأحجام فقط بالقيم المذكورة. لا تُضف `text-*` قديمة فوق الكلاسات السائلة الجديدة.

#### 6.1 `app/layout.tsx`

- أضف `Viewport` إلى الاستيراد:
  ```ts
  import type { Metadata, Viewport } from 'next';
  ```
- أضف بعد `metadata`:
  ```ts
  export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
    themeColor: '#0a0a0a',
    colorScheme: 'dark',
  };
  ```
- أضف إلى `<body>`: `w-full overflow-x-clip` مع الكلاسات الحالية.
- لا تغيّر السكربت الموجود في `<head>` ولا إعدادات الخطوط.

#### 6.2 `components/Navbar.tsx`

- حاوية الهيدر:
  - من: `mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8`
  - إلى: `page-shell`
- الشريط الداخلي: `h-16 px-3 sm:px-5` يبقى، وأضف `min-w-0`.
- شعار الصورة:
  - من: `h-14 ... sm:h-16`
  - إلى: `h-11 ... sm:h-14`
- روابط سطح المكتب:
  - أضف `min-h-11` لكل رابط، وزد الحشوة إلى `px-3.5 py-2.5`.
  - النص: `text-[0.8125rem] xl:text-sm`.
- زر «ابدأ مشروعك الآن»:
  - من: `h-9 px-4 text-xs`
  - إلى: `h-11 px-5 text-sm`.
- زر القائمة (الهامبرغر):
  - من: `size-9`
  - إلى: `size-11` (44×44).
- لوحة قائمة الجوال:
  - أعطها `id="mobile-menu"` وأضف لزر الفتح `aria-controls="mobile-menu"`.
  - غلاف اللوحة: `max-h-[calc(100svh-6rem)] overflow-y-auto overscroll-contain`.
  - روابط القائمة: `min-h-11 items-center py-3 text-sm`.
  - زر CTA داخل القائمة: `h-12 w-full`.
- لا تغيّر منطق `IntersectionObserver` أو `AnimatePresence`.

#### 6.3 `components/Hero.tsx`

- القسم:
  ```tsx
  className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden pb-10 pt-24 supports-[height:100svh]:min-h-[100svh] sm:pb-14 sm:pt-28 lg:pt-32"
  ```
- الحاوية:
  - من: `relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8`
  - إلى: `page-shell relative z-10`
- العمود النصي: `max-w-3xl` ← `max-w-4xl`.
- شارة الهيرو العلوية:
  - الحشوات: `gap-x-2 gap-y-1 px-3 py-2 sm:px-5 sm:py-2.5`.
  - النصوص: `text-[0.8125rem] sm:text-sm`.
  - أضف `text-center leading-relaxed`.
  - الفاصلتان `·` (العنصران `aria-hidden`): أضف `hidden xs:inline` لتقليل الازدحام تحت 480px.
- العنوان `h1`:
  - احذف: `text-3xl ... sm:text-4xl ... lg:text-[2.85rem] xl:text-[3.25rem]`.
  - استخدم: `fluid-h1 text-white`.
- الفقرة:
  - استبدل `text-sm ... sm:text-base` بـ `fluid-lead mx-auto max-w-2xl text-white`.
- الحاوية الزرقاء/السماوية للزرين:
  - أضف `w-full sm:w-auto`.
  - الأزرار تحتفظ بـ `h-12` وأضف `min-h-12`.
- صف المزايا (Speed / Code / AI):
  - `text-[11px]` ← `text-xs sm:text-sm`.
  - `gap-x-4 gap-y-2.5`.
- التوهجات الثلاثة:
  - الأول: `w-[min(800px,140vw)] h-[clamp(300px,45vw,500px)]`.
  - الثاني والثالث: `size-[clamp(14rem,28vw,24rem)]`.
  - قلّل الـ blur على الجوال: `blur-[80px] sm:blur-[120px] lg:blur-[140px]`.
- غلاف شريط البطاقات الزجاجية: `mt-8 sm:mt-10 lg:mt-12`.

#### 6.4 `components/GlassGoalsMarquee.tsx` و`components/GlassCard.tsx`

**GlassGoalsMarquee:**

- الحاوية:
  - من: `mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 px-4 sm:grid-cols-3 sm:gap-5 sm:px-6 lg:gap-6 lg:px-8`
  - إلى: `page-shell relative z-10 grid w-full grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5 lg:gap-6`
- أضف إلى الغلاف الخارجي `py-7 sm:py-9 lg:py-10` بدل `py-8 sm:py-10` (اختياري).

**GlassCard:**

- ارتفاع البطاقة:
  - `min-h-[188px] ... sm:min-h-[200px]`
  - ← `min-h-[clamp(9.5rem,26vw,12.5rem)]`.
- الحشوات: `px-5 py-4 sm:px-7 sm:py-6`.
- العنوان:
  - من: `text-2xl ... sm:text-[1.65rem]`
  - إلى: `fluid-card-title`.
- النص الفرعي: `fluid-small`.
- أضف `w-full` للبطاقة؛ فهي داخل شبكة وليست بعرض ثابت.

#### 6.5 `components/SplitShowcase.tsx` و`components/ShowcaseFloatingIcons.tsx`

- القسم: `py-20 lg:py-28` ← `section-y`.
- الحاوية: `relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8` ← `page-shell relative`.
- الشبكة:
  - `grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14`
  - ← `grid grid-cols-1 items-center gap-10 xl:grid-cols-12 xl:gap-14`.
  - **مهم:** التقسيم الجانبي يبدأ من `xl` وليس `lg` حتى لا تزدحم بطاقات المعاينة على التابلت.
- العمود النصي: `lg:col-span-5 lg:pr-2` ← `xl:col-span-5 xl:pr-2`.
- العمود البصري: `lg:col-span-7` ← `xl:col-span-7`.
- العنوان:
  - احذف `text-3xl ... sm:text-4xl lg:text-5xl`.
  - استخدم `fluid-h2`.
- الفقرة: `fluid-body`.
- شارة العنوان:
  - أضف `max-w-full flex-wrap justify-center gap-x-2 gap-y-1 text-center`.
- القائمة: `text-sm sm:text-base` مع `items-start` والأيقونة `mt-0.5 shrink-0`.
- زر العرض:
  - أضف `min-h-12 w-full justify-center sm:w-auto`.
  - حشوة: `px-5 py-3 sm:px-7`.
- صف المزايا السفلي: `flex flex-wrap items-center gap-x-4 gap-y-2`.
- لوحة المعاينة الداخلية:
  - `min-h-[420px] ... sm:min-h-[480px] p-5 sm:p-8 lg:p-10`
  - ← `min-h-[clamp(20rem,52vw,30rem)] p-4 sm:p-6 lg:p-8`.
- صف البطاقات الثلاث:
  - `max-w-lg` ← `max-w-[22rem] sm:max-w-[30rem] lg:max-w-[36rem] xl:max-w-[38rem]`.
- البطاقة الوسطى:
  - من: `w-64 ... sm:w-72 sm:p-6`
  - إلى: `w-full max-w-[16rem] p-4 sm:max-w-[18rem] sm:p-6`.
- البطاقتان الجانبيتان:
  - `hidden ... sm:block sm:w-56` ← `hidden lg:block lg:w-40 xl:w-44`.
  - الإزاحة: `lg:translate-x-4 xl:translate-x-6` وبالمقابل السالبة.
  - **لا** تظهران على 320–1023px.
- الأيقونات العائمة في `ShowcaseFloatingIcons`:
  - غلافها: أضف `hidden md:block`.
  - هذا يحسّن الأداء ويمنع أي تجاوز بصري على الجوال.
- الشارة السفلية `Lighthouse`: تبقى `hidden sm:flex`، وأضف `max-w-[calc(100%-2rem)]`.

### 7. `components/MissionVisionSection.tsx`

- القسم:
  - `px-4 py-20 ... sm:py-24 lg:py-28` ← `section-y` فقط (احذف `px-*` لأن الحاوية ستتولى الحشو).
- أضف حاوية: `<div className="page-shell relative z-10">` ثم داخلها `<div className="content-shell space-y-12 sm:space-y-14 lg:space-y-16">`.
- العنوان الرئيسي: استبدل `text-2xl ... sm:text-4xl ... lg:text-[2.65rem]` بـ `fluid-h2`.
- شبكة البطاقات الثلاث:
  - من: `grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6`
  - إلى: `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6`.
  - البطاقة الثالثة: أضف `sm:col-span-2 lg:col-span-1` حتى لا تبقى وحيدة في صف غير متوازن على التابلت.
- حشوات محتوى البطاقات: `p-6 sm:p-7` ← `p-5 sm:p-6 lg:p-7`.
- أرقام `NumberTicker`: `text-3xl sm:text-4xl` ← `fluid-stat`.
- عناوين البطاقات: `text-xl sm:text-2xl` ← `fluid-h3`.
- نصوص البطاقات: `text-xs ... sm:text-sm` ← `fluid-small`.
- شبكة المقالات الثلاثة:
  - `grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6`
  - ← `grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 lg:gap-6`.
  - في مقاس 768–1279 ستظهر عمودان + بطاقة أخيرة بعرض كامل؛ هذا أفضل من ثلاثة أعمدة ضيقة.
- حشوة المقالات: `p-6 ... sm:p-7` ← `p-5 sm:p-6 lg:p-7`.
- نص المقال: `text-sm ... sm:text-base` ← `fluid-body`.
- زر CTA:
  - من: `h-12 min-w-[220px] px-8 ... sm:h-13`
  - إلى: `min-h-12 w-full max-w-sm px-6 sm:w-auto sm:min-w-[14rem] sm:px-8 sm:min-h-14`.
- لا تغيّر `NeonLaserBackground` أو `DotPattern`.

### 8. `components/ContactSection.tsx`

- القسم:
  - `py-20 lg:py-28 px-4 sm:px-6 lg:px-8` ← `section-y` (بدون px).
- أضف بين القسم والمحتوى: `<div className="page-shell relative">` ثم `<div className="form-shell space-y-12">`.
- العنوان: `text-3xl sm:text-4xl` ← `fluid-h2`.
- الفقرة: `text-sm sm:text-base` ← `fluid-lead`.
- بطاقة النموذج الداخلية: `p-6 sm:p-10` ← `p-5 sm:p-8 lg:p-10`.
- شبكة الاسم/التواصل:
  - `grid grid-cols-1 sm:grid-cols-2 gap-5` ← `grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5`.
- **جميع الحقول** (`input`, `select`, `textarea`):
  - أضف `text-base sm:text-sm` بدل `text-sm` فقط.
  - أضف `min-h-12` للحقول المفردة.
  - أضف `w-full min-w-0`.
  - هذا يمنع تكبير iOS التلقائي عند 16px.
- رسالة النجاح: أضف `break-words` حول عرض `contactInfo`.
- شارة القسم العلوية: أضف `max-w-full flex-wrap justify-center gap-y-1 text-center`.
- التوهج السفلي:
  - `w-[700px] h-[300px]` ← `w-[min(700px,140vw)] h-[clamp(180px,30vw,300px)]`.
- صف شارات الثقة: `flex flex-wrap items-center justify-between gap-x-4 gap-y-2`.
- صف القنوات السفلية: `flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-start`.
- زر واتساب: أضف `min-h-11`.
- زر الإرسال: `py-4` يبقى (ارتفاع كافٍ)، وأضف `min-h-12 w-full`.
- لا تغيّر منطق `handleSubmit` أو `handleResetForm` أو target WhatsApp.

### 9. `components/Footer.tsx`

- الفوتر: استبدل `px-4 sm:px-6 lg:px-8` بـ `px-0`، وأضف `safe-bottom`.
- أضف غلافًا داخليًا: `<div className="page-shell relative flex ...">` بدل `mx-auto flex max-w-7xl ...`.
- روابط الفوتر:
  - من: `flex items-center gap-6 text-xs`
  - إلى: `flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs sm:text-sm`.
  - كل رابط: `inline-flex min-h-11 items-center px-1`.
- الصف السفلي: `flex flex-col items-center justify-between gap-6 sm:flex-row`.
- النص العملاق: `text-[15vw]` ← `text-[clamp(3rem,13vw,11rem)]`.
- الحقوق: `text-xs` بدل `text-[11px]`.
- زر العودة للأعلى: `size-11` (أو `p-3` مع `min-h-11 min-w-11`).

### 10. المكوّنات غير المستوردة حاليًا — طبّقها فقط إذا كانت مستخدمة

#### `components/FilterTabs.tsx`

- غلاف التمرير: أضف `-mx-4 px-4 sm:mx-0 sm:px-0` و`snap-x snap-mandatory overscroll-x-contain`.
- كل زر: `min-h-11 snap-start px-3.5 py-2.5 text-xs sm:px-4 sm:text-sm`.
- أضف `scroll-px-4` للحاوية.

#### `components/ProjectCard.tsx`

- شبكة المشاريع في الصفحة المستخدمة لها:
  - `grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`
  - ← `grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-5 sm:gap-6`.
- أزرار البطاقة: `min-h-11 px-3 py-2.5`؛ وعلى 320px اجعلها `grid-cols-1` ثم `min-[380px]:grid-cols-2`.
- شريط عنوان المتصفح: `min-w-0` + `truncate` للرابط، وأخفِ `SSL` تحت 360px إن لزم.
- النصوص: `text-xs sm:text-sm`، والعنوان `text-lg sm:text-xl`، والوصف `line-clamp-2`.
- حشوة جسم البطاقة: `p-4 sm:p-5`.

#### `components/StatsBand.tsx`

- الشبكة:
  - `grid grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8`
  - ← `grid grid-cols-1 gap-6 px-4 min-[420px]:grid-cols-2 sm:gap-8 sm:px-6 lg:grid-cols-4 lg:px-8`.
- الوصف: `text-[10px]` ← `text-xs sm:text-sm`، و`max-w-[190px]` ← `max-w-[16rem]`.
- التوهج: `w-[560px]` ← `w-[min(560px,130vw)]`.
- الأيقونات والأرقام تبقى.

#### `components/TechCapabilities.tsx`

- الشبكة `md:grid-cols-6` تبقى؛ لا تجعلها 6 أعمدة قبل 768px.
- حشوات البطاقات: `p-6 sm:p-8` ← `p-5 sm:p-6 lg:p-8`.
- العناوين: `fluid-h3`، والنصوص: `fluid-small`.
- حقول المحادثة الوهمية: `max-w-[85%]` تبقى، وأضف `break-words`.
- الشبكة الداخلية الثلاثية: `grid-cols-1 sm:grid-cols-3` تبقى.
- النص العملاق «ع»: `text-[9rem]` ← `text-[clamp(4rem,12vw,9rem)]`.

#### `components/QuickPreviewModal.tsx`

- على الجوال اجعل المودال ملء الشاشة تقريبًا:
  ```tsx
  className="relative z-10 flex h-[100dvh] w-full flex-col overflow-hidden rounded-none border border-white/15 bg-[#121214] shadow-2xl sm:h-auto sm:max-h-[90svh] sm:max-w-4xl sm:rounded-3xl"
  ```
- الغلاف الخارجي: `p-0 sm:p-6`، وأضف `items-end sm:items-center`.
- رأس المودال: `px-4 py-3 sm:px-6 sm:py-4`، وزر الإغلاق `size-11` مع `aria-label`.
- الجسم: `p-4 sm:p-6`، وأضف `overflow-y-auto overscroll-contain`.
- شريط العنوان: `min-w-0` للرابط + `truncate`، وأخفِ شارة `Live Simulator` تحت `sm`.
- أزرار «أضف للسلة»: `min-h-11`.
- زر إرسال المحادثة: `size-11`.
- حقول المودال: `text-base sm:text-sm` (منع تكبير iOS).
- الفوتر: أزرار `min-h-11`، وعلى الجوال `flex-col` مع `w-full` لكل زر.
- أضف `pb-[max(1rem,env(safe-area-inset-bottom))]` للفوتر.

### 11. ما يجب ألا تفعله

- لا تضف أقسام StatsBand أو ProjectCard أو TechCapabilities إلى الصفحة الحالية.
- لا تغيّر نصوص العناوين أو الأزرار أو الترتيب.
- لا تستبدل خطوط Kufi/Cairo.
- لا تحذف `AuroraText` أو `BorderBeam` أو `Meteors` أو `NeonLaserBackground` أو `MagicCard`.
- لا تحوّل الصفحة إلى وضع فاتح أو تغيّر الألوان.
- لا تستخدم `position: fixed` لعناصر جديدة.
- لا تستخدم `overflow-x: hidden` على أقسام فردية لإخفاء أخطاء؛ أصلح العرض أولًا.
- لا تجعل كل الأزرار `w-full` على سطح المكتب؛ فقط على الجوال.
- لا تضع `max-width` بالبكسل على البطاقات؛ استخدم `rem` أو `%`.
- لا تكرر `@theme` أو `@layer base` في نهاية الملف.

### 12. اختبار القبول — نفّذه قبل التسليم

#### 12.1 العروض الإلزامية

اختبر الصفحة على كل هذه العروض، عموديًا وأفقيًا عند الحاجة:

```
320 × 568      (iPhone SE صغير)
360 × 640
375 × 667
390 × 844
414 × 896
480 × 800
568 × 320      (هاتف أفقي)
640 × 960
768 × 1024     (iPad عمودي)
820 × 1180
1024 × 768     (iPad أفقي)
1180 × 820
1280 × 800
1440 × 900
1536 × 864
1920 × 1080    (Full HD / TV)
2560 × 1440
3840 × 2160    (4K)
```

#### 12.2 فحص التمرير الأفقي

في Console على كل عرض:

```js
document.documentElement.scrollWidth <= window.innerWidth + 1
```

يجب أن تكون النتيجة `true` في كل الحالات.

وللعثور على العناصر المتجاوزة:

```js
[...document.querySelectorAll('body *')].filter((el) => {
  const rect = el.getBoundingClientRect();
  const style = getComputedStyle(el);
  return (
    rect.width > 0 &&
    (rect.left < -1 || rect.right > window.innerWidth + 1) &&
    style.position !== 'fixed' &&
    !el.closest('[aria-hidden="true"]')
  );
}).slice(0, 30);
```

#### 12.3 قائمة تحقق يدوية

- [ ] لا يوجد تمرير أفقي على أي عرض.
- [ ] الهيدر لا يتداخل مع المحتوى، وقائمة الجوال تُفتح وتُغلق وتُمرّر عند قصر الشاشة.
- [ ] كل زر/رابط تفاعلي ≥ 44×44px (افحص بـ DevTools → Computed).
- [ ] الحقول تركز دون تكبير الصفحة على iOS (خط 16px على الجوال).
- [ ] بطاقة `SplitShowcase` الوسطى لا تُقصّ عند 320px.
- [ ] روابط الفوتر تلتفي في صفوف ولا تُقصّ.
- [ ] البطاقات الزجاجية الثلاث مكدّسة على الجوال، وثلاثة أعمدة من 768px.
- [ ] قسم الرسالة: عمود واحد على الجوال، عمودان من 480px، ثلاثة من 1024px.
- [ ] النموذج: عمود واحد حتى 767px، عمودان من 768px.
- [ ] لا توجد عناصر لاصقة أو أزرار تخرج عن الحاوية.
- [ ] التوهجات والخلفيات لا تسبب scrollbars.
- [ ] على 1440px و1920px و3840px: المحتوى محصور فعليًا في 1440px، والفواصل الرأسية متوازنة.
- [ ] لا تتجاوز العناوين 68px، ولا النصوص الأساسية 20px، على 4K.
- [ ] الشاشات الكبيرة لا تعرض بطاقات بعرض ضخم أو مساحات فارغة غير مبررة.
- [ ] الوضع RTL سليم، والمحاذاة العكسية صحيحة.
- [ ] الأنيميشن يعمل، و`prefers-reduced-motion` يوقفه.
- [ ] نموذج التواصل يعمل، ورسالة النجاح تظهر، والواتساب يفتح.
- [ ] لا أخطاء في Console، ولا تحذيرات hydration.
- [ ] `npm run build` ينجح دون أخطاء TypeScript.

#### 12.4 التحقق النهائي

```bash
npm run build
npm run start
```

- اختبر على متصفح Chromium وSafari (أو WebKit في Playwright إن أمكن).
- اختبر تكبير المتصفح 200% على 1280px (يعادل 640px تقريبًا).
- التقط لقطات بعد التعديل على: 320، 768، 1440، 1920، 3840.

### 13. صيغة التسليم المطلوبة

نفّذ التعديلات مباشرة على الملفات. لا تكتفِ بشرح خطة أو إعطاء مقتطفات. في النهاية أرسل:

1. جدولًا بكل ملف تم تعديله وسبب التعديل.
2. **المحتوى الكامل** لكل ملف تم تعديله، مع عنوان المسار في بدايته، وبدون أي اختصار أو `...` أو «باقي الكود كما هو».
3. ملخص نقاط التوقف التي أضفتها.
4. نتائج فحص التمرير الأفقي على العروض المذكورة.
5. أي ملاحظة عن أجزاء لم تُختبر (إن وجدت) وكيفية اختبارها.

**معايير النجاح النهائية:** موقع Fast-Code يبدو مصممًا خصيصًا لكل شاشة، وليس نسخة مصغّرة من الديسكتوب أو نسخة ممدودة منه؛ مع الحفاظ الكامل على الهوية البصرية والحركات والوظائف.

## نهاية البرومبت


