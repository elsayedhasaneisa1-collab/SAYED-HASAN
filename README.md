# Sayed Hasan — Creative Developer Portfolio

بورتفوليو سينمائي تفاعلي مبني على **React + TypeScript + Vite + Tailwind CSS**، مع Three.js / React Three Fiber، GSAP + ScrollTrigger، Framer Motion، Lenis و Lucide React.

> 🟢 **ملف واحد فقط للتحكم بكل شيء:** `src/config/portfolio.config.ts`
> لا تعدّل أي مكوّن لتغيير الاسم، الألوان، الخطوط، المشاريع، المهارات، الأقسام، الروابط، المقدمة أو المؤثرات.

📦 الملفات كاملة في: `Sayed-Hasan-Portfolio.zip` (جذر المشروع)، وأيضًا قابلة للتحميل من الفوتر عبر `/downloads/Sayed-Hasan-Portfolio.zip` — يمكن تعطيل الرابط من `footer.sourceZip` في الإعدادات.

---

## 1. الأصول المرفقة (مهم)

الصور المرفقة في الرسالة لم تكن متاحة كملفات داخل بيئة المشروع، لذلك تم تجهيز أصول بصرية مطابقة للهوية داخل `public/` بنفس المسارات الموجودة في الإعدادات.

لاستخدام **الشعار الأصلي SH** و**صورتك الشخصية الأصلية** دون تعديل أي كود:

| الملف المطلوب | المسار الذي يستبدله |
|---|---|
| شعار SH الأصلي PNG | `public/assets/sh-logo.png` |
| صورتك الشخصية JPG/PNG | `public/assets/profile.jpg` |

فقط انسخ الملف الأصلي فوق المسار بنفس الاسم (وإذا غيّرت الصيغة، عدّل `assets.logo` أو `assets.profile` في ملف الإعدادات). الشعار يُستخدم في: المقدمة، الـ Hero، الشريط العلوي، About، Experience و Footer.

**فيديو المقدمة:** `public/video/intro.mp4` — مقطع 4 ثوانٍ مضغوط (حوالي 32KB، بلا صوت، 960×540). استبدله بأي MP4/WebM مدته 4 ثوانٍ بنفس الاسم، أو غيّر `intro.videoSrc` في الإعدادات. إذا كان الملف مفقودًا أو غير مدعوم، تعمل المقدمة تلقائيًا كـ **CSS + GSAP fallback** بنفس الشعار والإضاءة والانتقال، دون توقف الموقع.

---

## 2. التشغيل

```bash
npm install
npm run dev      # تطوير محلي
npm run build    # إنتاج → dist/
npm run preview  # معاينة النسخة المبنية
```

متوافق مع **Vercel** (Static/Vite build) و**Termux** (`npm install && npm run build`). لا يوجد Backend، ولا قاعدة بيانات، ولا مفاتيح API، ولا خدمات مدفوعة.

---

## 3. ما الذي يمكنك تعديله من `portfolio.config.ts` فقط؟

| القسم في الملف | المحتوى |
|---|---|
| `personal` | الاسم الكامل/المختصر، المسمى، النبذة، الفقرات، البريد، WhatsApp، الروابط الاجتماعية، التوفر |
| `assets` | الشعار، صورة البروفايل، favicon، صورة OG |
| `seo` | العنوان، الوصف، الكلمات المفتاحية، OG/Twitter، رابط الموقع |
| `theme.dark` / `theme.light` | كل ألوان الوضعين: الخلفية، الأسطح، النصوص، الحدود، الأزرق، الأخضر، التوهج |
| `theme.fonts` / `typography` / `layout` / `lighting` | الخطوط، أحجام النصوص، المسافات، نصف القطر، شدة الإضاءة |
| `intro` | التفعيل، المدة `4000ms`، مسار الفيديو، مسار الشعار، التخطي، الصوت، `oncePerSession`، انتقال النهاية، الفلتر البديل |
| `projects.items` | إضافة/تعديل/حذف مشروع: الاسم، الوصف، الصورة، معرض الصور، الروابط، التقنيات، التصنيف، اللون، الترتيب، الإظهار، التفاصيل |
| `skills.items` | الاسم، الوصف، الأيقونة، التصنيف، المستوى، الترتيب، الإظهار |
| `experience.items` / `services.items` / `stats` | كل محتوى الخط الزمني والخدمات والإحصاءات |
| `sections` | إظهار/إخفاء أي قسم، ترتيبه، عنوانه، وصفه، وأزراره |
| `hero` / `about` / `contact` / `footer` / `labels` | كل النصوص والعناوين والأزرار |
| `effects` | تفعيل/تعطيل كل المؤثرات: 3D، التمرير الناعم، المؤشر، Parallax، 3D Hover، Liquid، الإضاءة، Progress، Morphing، الحبيبات، الصوت، السرعة والكثافة |

### إضافة مشروع جديد
انسخ أحد الكائنات داخل `projects.items`، غيّر `id`، ثم اضبط `order` و `visible: true` — سيظهر تلقائيًا في الشبكة والفلاتر وصفحة التفاصيل.

### إخفاء / إعادة ترتيب قسم
في `sections` غيّر `visible: false` أو بدّل قيم `order`. شريط التنقل، المؤشرات والروابط تتحدث تلقائيًا.

### الأيقونات
اكتب اسم أي أيقونة من Lucide في `icon` (مثل `Atom`, `Sparkles`, `GitBranch`). السجل في `src/lib/icons.tsx` يحوّل الاسم إلى مكوّن فقط، ولا يحتوي بيانات.

---

## 4. الثيم والأداء

- الوضع الافتراضي يحترم إعداد الجهاز، ويُحفظ اختيار المستخدم في `localStorage` (المفتاح من الإعدادات).
- كل الألوان والخطوط والأحجام تُحقن كـ **CSS Variables** على `:root` قبل أول رسم، فلا يوجد وميض ولا شاشة تحميل إضافية.
- المقدمة تُشغّل مرة واحدة لكل جلسة (`sessionStorage`)، مع زر تخطي وزر `Esc`، ولا تُعاد عند التنقل بين الأقسام.
- مشهد Three.js يُحمّل كسولًا عبر `React.lazy` + `IntersectionObserver`، ويُوقف خارج نطاق العرض، مع DPR محدود وعدد عناصر محسوب من `effects.density`.
- `prefers-reduced-motion` والأجهزة الضعيفة تُعطّل المؤثرات الثقيلة تلقائيًا، مع بديل CSS خفيف.
- الصور `loading="lazy"`، الفيديو بلا صوت بشكل افتراضي، والمؤثرات الصوتية معطّلة ولا تعمل أبدًا تلقائيًا.
- SEO: عنوان/وصف/OG/Twitter و JSON-LD `Person` تُبنى من الإعدادات.

---

## 5. بنية الملفات الجديدة/المعدّلة

```
index.html                         بيانات SEO الأساسية + preload
src/main.tsx                       تطبيق الثيم/الخطوط/SEO قبل الرسم
src/index.css                      نظام التصميم + CSS Variables
src/App.tsx                        الربط العام وترتيب الأقسام
src/config/portfolio.config.ts     ⭐ المصدر الوحيد لكل البيانات والإعدادات
src/lib/portfolio.ts               دوال مساعدة تقرأ الإعدادات فقط
src/lib/runtime.tsx                سياق الثيم/الأداء
src/lib/icons.tsx                  سجل أسماء أيقونات Lucide
src/components/
  Intro.tsx                        المقدمة: فيديو + GSAP + CSS fallback
  MotionSystem.tsx                 Lenis + ScrollTrigger + Parallax + Progress
  Scene3D.tsx / HeroScene.tsx      مشهد R3F كسول الأداء
  CustomCursor.tsx / Nav.tsx / Footer.tsx / ProjectModal.tsx / ui.tsx
  sections/                       Home · About · Projects · Skills · Experience · Services · Contact
public/assets/                     الشعار + البروفايل + معاينات المشاريع
public/video/intro.mp4             فيديو المقدمة 4 ثوانٍ
```

---

## 6. ملاحظات الاستبدال السريع

```bash
# استبدال فيديو المقدمة مع ضغط مناسب (اختياري)
ffmpeg -i your-intro.mp4 -t 4 -vf "scale=960:-2,fps=24" -an \
  -c:v libx264 -crf 30 -pix_fmt yuv420p -movflags +faststart public/video/intro.mp4
```

كل مسار قابل للتغيير من `intro` و `assets` في ملف الإعدادات. لا تضع أسرارًا أو مفاتيح API داخل الإعدادات؛ الموقع静态 بالكامل.
