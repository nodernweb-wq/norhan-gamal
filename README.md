# Nourhan Gamal Portfolio

Next.js 16 (App Router) + Tailwind CSS v4. الأنيميشن كلها CSS فقط. الصفحة Static والـ JavaScript الوحيد فيها هو سلايدر Before/After.

## تشغيل
```bash
npm install
npm run dev        # تطوير
npm run build && npm start   # برودكشن
npm run images:check         # يقولك مين من الصور ناقص
```
بعد ما تضيف صور جديدة في `public/images` اعمل rebuild (أو أعد تشغيل dev). السيرفر بيتأكد من وجود الصورة وقت البناء.

## الداتا: ملف واحد لكل سكشن (`src/data`)
| السكشن | الملف |
|---|---|
| الإعدادات + SEO + Keywords + Navbar + السوشيال | `site.js` |
| Hero | `hero.js` |
| الشريط المتحرك | `marquee.js` |
| Selected Work | `work.js` |
| From sketch to set + Before/After | `process.js` |
| Creative Practice | `practice.js` |
| Mood boards | `moodboards.js` |
| Cut. Paste. Repeat. | `collage.js` |
| Experiments with AI | `ai.js` |
| About (Timeline, Courses, Skills) | `about.js` |
| Walls for kids | `walls.js` |
| Shows (معارض، مسابقات، عملاء) | `shows.js` |
| Contact | `contact.js` |

`src/app/page.jsx` بيستورد الملفات دي ويمررها للمكونات. لما تعمل لوحة التحكم بدّل الـ imports دي بـ fetch من الـ API بنفس الشكل بالظبط.

## Folders في Selected Work
كل كارت في Selected Work عبارة عن Folder: لما المستخدم يدوس عليه بيفتح مودل فيه الصور والفيديوهات (أسهم الكيبورد وEsc شغالين). صورة الكارت بتتحط أوتوماتيك كأول عنصر، والباقي من `media` في `src/data/work.js`:
```js
media: [
  { type: "image", src: "/images/work/x/02.jpg", alt: "...", caption: "اختياري" },
  { type: "video", src: "/videos/x.mp4", poster: "/images/work/x/poster.jpg", alt: "..." },   // ملف mp4 في public/videos
  { type: "embed", url: "https://www.youtube-nocookie.com/embed/VIDEO_ID", alt: "..." },       // يوتيوب/فيميو
]
```
الفيديو بيتحمل بس لما المستخدم يفتحه (`preload="metadata"`).

## الصور (مفيش صور اتعملت)
ضع الصور في `public/images` بنفس المسارات المكتوبة في ملفات الداتا. لو الصورة مش موجودة بيظهر مكانها placeholder بنفس المقاس (بدون CLS).
صورة نورهان موجودة: `public/images/nourhan/hero.png`.

```
TODO  public/images/about/studio-table.jpg   (about.js)
TODO  public/images/ai/ai-01.jpg   (ai.js)
TODO  public/images/ai/ai-02.jpg   (ai.js)
TODO  public/images/ai/ai-03.jpg   (ai.js)
OK  public/images/nourhan/hero.png   (about.js, hero.js)
TODO  public/images/og-cover.jpg   (site.js)
TODO  public/images/process/01-sketch.jpg   (process.js)
TODO  public/images/process/02-behind-the-scenes.jpg   (process.js)
TODO  public/images/process/03-finished-set.jpg   (process.js)
TODO  public/images/process/04-final-frame.jpg   (process.js)
TODO  public/images/process/compare-after.jpg   (process.js)
TODO  public/images/process/compare-before.jpg   (process.js)
TODO  public/images/walls/corridor-mural.jpg   (walls.js)
TODO  public/images/walls/flower-wall.jpg   (walls.js)
TODO  public/images/walls/space-mural.jpg   (walls.js)
TODO  public/images/work/ai-concept.jpg   (moodboards.js, work.js)
TODO  public/images/work/casio-lk265.jpg   (hero.js, work.js)
TODO  public/images/work/character-painting.jpg   (collage.js, work.js)
TODO  public/images/work/collage-ouch.jpg   (collage.js, work.js)
TODO  public/images/work/footwear-design.jpg   (collage.js, moodboards.js, work.js)
TODO  public/images/work/office-set.jpg   (moodboards.js, work.js)
TODO  public/images/work/play-white-heart.jpg   (moodboards.js, work.js)
TODO  public/images/work/residential-reception.jpg   (hero.js, moodboards.js, work.js)

1/23 images found.
```
وكمان: `public/images/og-cover.jpg` (1200x630 للشير) وأيقونة `src/app/icon.png` (وامسح سطر `icons` من `layout.jsx`).

## قبل النشر
1. غيّر `url` في `site.js` (أو متغير البيئة `NEXT_PUBLIC_SITE_URL`).
2. اكتب رقم الواتساب في `contact.js` (بالصيغة الدولية بدون +) عشان الزرار يظهر.
3. الفورم دلوقتي `mailto`. غيّر `form.action` في `contact.js` لما يبقى عندك API.
4. استبدل نص السكشن "Experiments with AI" (`ai.js`) لأنه placeholder من التصميم.
5. أضف باقي الأحداث في `about.js > timeline.more` (بيظهر زرار See full timeline تلقائيًا).

## لوحة التحكم (/admin)
تحكم كامل في كل محتوى الموقع: النصوص في Firebase Firestore، الصور والفيديو (حتى 100MB) على Cloudflare R2، والدخول بإيميل وباسورد.
الإعداد خطوة بخطوة في `ADMIN-SETUP.md` ومتغيرات البيئة في `.env.example`. ملفات `src/data` هي القيم الافتراضية (الموقع بيشتغل بيها لحد ما تعدّل من اللوحة).
