export interface LearningTip {
  id: string;
  title: string;
  titleHa: string;
  titleAr: string;
  description: string;
  descriptionHa: string;
  descriptionAr: string;
  code: string;
}

export const DAILY_TIPS: LearningTip[] = [
  {
    id: 'tip-1',
    title: 'Glassmorphism Effect',
    titleHa: 'Fasalin Glasi (Glassmorphic)',
    titleAr: 'تأثير زجاجي ضبابي (Glassmorphism)',
    description: 'Create a modern frosted glass effect using backdrop-filter and transparency in HTML styling!',
    descriptionHa: 'Samu siffar glasi dake nuna abubuwan canza launi ta amfani da backdrop-filter na musamman!',
    descriptionAr: 'تصميم بطاقة زجاجية غامضة وجميلة جداً باستخدام خصائص الشفافية في لغة التنسيق والتأثير الفني!',
    code: `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background: linear-gradient(135deg, #070b19, #2b3b4f);
      height: 100vh;
      margin: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: sans-serif;
    }
    .glass-card {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      padding: 30px;
      border-radius: 20px;
      color: white;
      text-align: center;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
      max-width: 300px;
    }
  </style>
</head>
<body>
  <div class="glass-card">
    <h2>Glassmorphism</h2>
    <p>Frosted glass effect using CSS backdrop-filter and transparency.</p>
  </div>
</body>
</html>`
  },
  {
    id: 'tip-2',
    title: 'Hypertext Connections',
    titleHa: 'Hada Mahaifa (Links)',
    titleAr: 'روابط تشعبية وتأثير الفتح',
    description: 'Use the anchor tag with target="_blank" to open links safely in separate tags.',
    descriptionHa: 'Yi amfani da tag na a dake dauke da target="_blank" don bude mahaifa a sabon shafi.',
    descriptionAr: 'استخدم وسم المرساة متبوعاً بالخاصية target لتوجيه المتصفح في علامة تبويب خلفية جديدة.',
    code: `<!DOCTYPE html>
<html>
<body>
  <h1>Hyperlink portal</h1>
  <p>Learn more about coding at 
    <a href="https://ubaidutech.com" target="_blank" style="color: #38bdf8; text-decoration: none; font-weight: bold;">
      Ubaidutech Website
    </a>
  </p>
</body>
</html>`
  },
  {
    id: 'tip-3',
    title: 'Strong Text Hierarchy',
    titleHa: 'Muhimmin Rubutu (Strong)',
    titleAr: 'أهمية النصوص اللغوية والسميكة',
    description: 'Nesting tags <strong> and <em> creates emphasis and bold styles simultaneously for great accessibility.',
    descriptionHa: 'Hada tags na strong da em yana ba da kauri da kuma karkatar da rubutu a take guda.',
    descriptionAr: 'تداخل وسم الأهمية الكبيرة والخط المائل يمنح الكلمات بروزاً في دلالات محركات البحث وتنسيق المقالات.',
    code: `<!DOCTYPE html>
<html>
<body>
  <p>WARNING: This is <strong><em>extremely important</em></strong> for your HTML learning journey.</p>
</body>
</html>`
  },
  {
    id: 'tip-4',
    title: 'Numbered Steps List',
    titleHa: 'Jerin Matakai (ol)',
    titleAr: 'قوائم الخطوات المرتبة',
    description: 'Use an ordered list with type="A" to create customized alphabetical instructions.',
    descriptionHa: 'Yi amfani da ol mai dauke da type="A" don jera abubuwa cikin tsarin haruffa a b c.',
    descriptionAr: 'أنشئ قائمة مرتبة باستخدام الخاصية لتقسيم خطوات المهام والمراحل بأبجديات هندسية.',
    code: `<!DOCTYPE html>
<html>
<body>
  <h3>Web Developer Roadmap</h3>
  <ol type="A">
    <li>Learn HTML Skeleton</li>
    <li>Decorate with CSS Classes</li>
    <li>Program behavior with JS</li>
  </ol>
</body>
</html>`
  },
  {
    id: 'tip-5',
    title: 'Image Fallback Attributes',
    titleHa: 'Wutar Hoto da Bayani (alt)',
    titleAr: 'نصوص الصور البديلة (alt)',
    description: 'Always declare alt attributes inside <img> elements to assist visually impaired screen readers.',
    descriptionHa: 'Tabbas a saka alt a cikin tag na img domin fadar rubutun da ke bayyana idan hoto bai fito ba.',
    descriptionAr: 'احرص على ملء خاصية alt للصور لدعم قوارئ الشاشة وعرض معنوي بديل في حالات انقطاع الويب.',
    code: `<!DOCTYPE html>
<html>
<body>
  <h2>Tech image illustration</h2>
  <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=300" alt="Beautiful dark laptop on workspace" style="border-radius: 10px; width: 100%; max-width: 400px;">
</body>
</html>`
  }
];
