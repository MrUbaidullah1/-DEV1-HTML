import { Lesson, LevelConfig } from '../types';

export const LEVEL_CONFIGS: LevelConfig[] = [
  {
    level: 1,
    title: 'Level 1: Foundation',
    titleHa: 'Mataki na 1: Tushen HTML',
    titleAr: 'المستوى ١: الأساسيات',
    desc: 'Learn the basic structure of every webpage. The skeleton of the internet.',
    descHa: 'Koyi tsarin kowane shafi na yanar gizo. Kashi na ginin intanet.',
    descAr: 'تعلم الهيكل الأساسي لكل صفحة ويب. الهيكل العظمي للإنترنت.',
    icon: 'Footprints'
  },
  {
    level: 2,
    title: 'Level 2: Text & Formatting',
    titleHa: 'Mataki na 2: Rubutu & Tsari',
    titleAr: 'المستوى ٢: النصوص والتنسيق',
    desc: 'Mastering text elements, lists, and special characters.',
    descHa: 'Kware wajen amfani da alamun rubutu, jeri, da haruffa na musamman.',
    descAr: 'احتراف عناصر النصوص، القوائم، والرموز الخاصة.',
    icon: 'Type'
  },
  {
    level: 3,
    title: 'Level 3: Hyperlinks & Navigation',
    titleHa: 'Mataki na 3: Mahaifa & Shawagi',
    titleAr: 'المستوى ٣: الروابط والتنقل',
    desc: 'Connecting the web. Anchors, paths, and menus.',
    descHa: 'Hada gidan yanar gizo. Mahaifa, hanyoyin shafi, da menus.',
    descAr: 'ربط الويب ببعضه. الروابط التشعبية، المسارات، والقوائم.',
    icon: 'Link'
  },
  {
    level: 4,
    title: 'Level 4: Media & Embedding',
    titleHa: 'Mataki na 4: Kafafen Yada Labarai',
    titleAr: 'المستوى ٤: الوسائط والدمج',
    desc: 'Bringing life to pages with images, audio, and video.',
    descHa: 'Saka rai a shafukan yanar gizo da hotuna, sauti, da bidiyo.',
    descAr: 'إحياء صفحات الويب باستخدام الصور، الصوت، والفيديو.',
    icon: 'Image'
  }
];

export const LESSONS: Lesson[] = [
  // --- LEVEL 1 ---
  {
    id: 'l1-1',
    level: 1,
    title: 'What is HTML?',
    titleHa: 'Mene ne HTML?',
    titleAr: 'ما هو الـ HTML؟',
    readTime: '5 min read',
    analogy: {
      object: 'A House Structure 🏠',
      objectHa: 'Tsarin Gida 🏠',
      objectAr: 'هيكل المنزل 🏠',
      analogyText: 'HTML is the concrete brick skeleton of the house (the walls, the roof frame, and the door spaces). Without it, there is no house! CSS is like paint, curtains, and decoration, while JavaScript is like the electrical wiring and automated plumbing.',
      analogyTextHa: 'HTML shine kashin ginin bulo na gida. Ba tare da shi ba, babu gida! CSS kamar fenti ne da ado, yayin da JavaScript kuma kamar wayoyin wutar lantarki ne da famfo.',
      analogyTextAr: 'HTML هو الهيكل العظمي للمنزل (الجدران، إطار السقف ومساحات الأبواب). بدونه لا يوجد منزل! CSS هو فكرة الطلاء والستائر والديكور، بينما JS هو الأسلاك الكهربائية والسباكة الذكية.'
    },
    simpleExplanation: 'HTML stands for **HyperText Markup Language**. It is NOT a programming language because it does not have logic (like additions, loops, or complex conditions). Instead, it is a **markup language** that uses special symbols called **tags** to annotate text, telling the web browser (like Chrome, Firefox, or Safari) how to represent headers, text paragraphs, links, and documents.',
    simpleExplanationHa: 'HTML yana nufin **HyperText Markup Language**. Ba yaren tsara shiri (programming language) ba ne saboda ba shi da lissafi. Yare ne na alamar rubutu (markup language) wanda ke amfani da alamomi na musamman da ake kira **tags** don fada wa browser yadda zai nuna rubutu.',
    simpleExplanationAr: 'HTML تعني **لغة ترميز النصوص التشعبية**. إنها ليست لغة برمجة لأنها لا تحتوي على منطق برمجي (مثل العمليات الحسابية أو الحلقات). بدلاً من ذلك، هي **لغة ترميز** تستخدم علامات خاصة تسمى **الوسوم (tags)** لتخبر متصفح الويب بكيفية عرض النصوص والفرغات والروابط والفقرات.',
    keyConcepts: [
      {
        term: 'HyperText',
        def: 'Text that contains active links to other documents or websites.',
        defHa: 'Rubutu mai dauke da mahaifa (links) zuwa wasu takardu ko shafukan yanar gizo.',
        defAr: 'النص الذي يحتوي على روابط نشطة تأخذك إلى مستندات أو مواقع ويب أخرى.'
      },
      {
        term: 'Markup Language',
        def: 'A set of annotations applied to text to define its styling and structure.',
        defHa: 'Alamun da ake sawa a jikin rubutu don nuna fasali ko tsarin sa.',
        defAr: 'مجموعة من العلامات المطبقة على النص لتحديد تنسيقه وبنيته.'
      },
      {
        term: 'Browser',
        def: 'A software application (Chrome, Safari, Edge) that reads HTML and renders webpages.',
        defHa: 'Manhaja (kamar Chrome, Safari) da ke karanta lambobin HTML don nuna shafin yanar gizo.',
        defAr: 'تطبيق برمجي (مثل كروم، سفاري، إيدج) يقوم بقراءة كود الـ HTML وعرض صفحة الويب.'
      }
    ],
    exampleCode: `<!DOCTYPE html>
<html>
  <body>
    <h1>My First Heading</h1>
    <p>This is a paragraph of text!</p>
  </body>
</html>`,
    exampleExplanation: 'The standard HTML skeleton starts with `<!DOCTYPE html>`, which tells the browser we are using modern HTML5. Elements like `<h1>` render headers in bold, big fonts, while `<p>` represents paragraphs.',
    exampleExplanationHa: 'Kashin ginin HTML yana farawa da `<!DOCTYPE html>` wanda ke sanar da browser cewa muna amfani da HTML5. Alamun `<h1>` suna fito da manyan lakabi, yayin da `<p>` ke nuna sakin layi.',
    exampleExplanationAr: 'يبدأ هيكل الـ HTML القياسي بـ `<!DOCTYPE html>`، مما يخبر المتصفح أننا نستخدم HTML5 الحديث. تعرض عناصر `<h1>` عناوين بخط عريض وكبير، بينما تمثل عناصر `<p>` الفقرات.',
    quizQuestions: [
      {
        id: 'q1-1-1',
        type: 'multiple-choice',
        prompt: 'What does HTML stand for?',
        explanation: 'HTML stands for HyperText Markup Language, which is used to build structural markup for webpages.',
        options: [
          'HyperText Markup Language',
          'HighText Machine Language',
          'HyperTransfer Markup Link',
          'Home Tool Markup Language'
        ],
        correctAnswer: 'HyperText Markup Language'
      },
      {
        id: 'q1-1-2',
        type: 'true-false',
        prompt: 'HTML is considered a logical programming language like Python or C++.',
        explanation: 'HTML is a markup language, not a programming language, because it lacks logical structures such as loops, conditional variables, and algorithmic procedures.',
        correctAnswer: false
      }
    ]
  },
  {
    id: 'l1-2',
    level: 1,
    title: 'Tags & Elements',
    titleHa: 'Tags & Elements (Alamomi)',
    titleAr: 'الوسوم والعناصر (Tags & Elements)',
    readTime: '5 min read',
    analogy: {
      object: 'Labeled Storage Boxes 📦',
      objectHa: 'Akwatunan Ma\'ajiya Masu Alama 📦',
      objectAr: 'صناديق التخزين ذات الملصقات 📦',
      analogyText: 'Think of tags as labels on storage boxes. The open tag `<box>` is opening the box, the content inside is whatever you store inside, and the close tag `</box>` seals the box! Together, they form a complete element.',
      analogyTextHa: 'Yi tunanin "tags" a matsayin lakabi a jikin akwatin ajiya. Bude akwatin `<box>` yana bude akwatin, abubuwan ciki ne abin da kake ajiyewa, kuma rufewa `</box>` yana rufe akwatin!',
      analogyTextAr: 'فكر في الأوسوم (Tags) كملصقات على صناديق التخزين. وسم البداية `<box>` يفتح الصندوق، والمحتوى بداخله هو ما تخزنه، وسم النهاية `</box>` يغلق الصندوق! معاً يشكلون عنصراً كاملاً.'
    },
    simpleExplanation: 'An HTML **Tag** is a keyword enclosed in angle brackets, like `<p>`. Tags usually come in pairs: a start/opening tag (e.g., `<p>`) and an end/closing tag (e.g., `</p>` with a forward slash). \n\nAn HTML **Element** represents the entire building block, consisting of the start tag, the content in between, and the end tag. Some elements have no content and do not need a closing tag; these are called **empty elements** (like `<br>` for a line break or `<img>`).',
    simpleExplanationHa: 'A cikin HTML, **Tag** kalma ce da ke tsakanin kusurwoyi, misali `<p>`. Yawanci suna zuwa bibbiyu: na farawa (misali `<p>`) da na karkarewa (misali `</p>` mai dauke da slash `/`). **Element** kuma shine hadaddiyar tag ta farawa, da abinda ke ciki, da kuma tag ta karshe.',
    simpleExplanationAr: 'وسم الـ HTML هو كلمة محددة بين قوسين زاويين، مثل `<p>`. تأتي الأوسم عادةً في أزواج: وسم بداية (مثال `<p>`) وسم نهاية (مثال `</p>` مع مائل للأمام). يمثل **العنصر (Element)** اللبنة الكاملة المكونة من وسم البداية، المحتوى الذي بينهما، وسم النهاية.',
    keyConcepts: [
      {
        term: 'Tag',
        def: 'An individual tag syntax such as <h1> or </h1>.',
        defHa: 'Daidaikon alama guda daya kamar <h1> ko </h1>.',
        defAr: 'الوسم الفردي، مثل <h1> أو </h1>.'
      },
      {
        term: 'Element',
        def: 'The complete construct from the opening tag, content, to closing tag.',
        defHa: 'Hadin gwiwa baki daya daga tag din farawa, abun ciki, zuwa tag din rufewa.',
        defAr: 'التكوين الكامل من وسم البداية والمحتوى وحتى وسم النهاية.'
      },
      {
        term: 'Empty Elements',
        def: 'Elements that do not require closing tags, like <br> or <img>.',
        defHa: 'Alamomin da ba sa bukatar tag din rufewa, kamar <br> ko <img>.',
        defAr: 'العناصر التي لا تتطلب وسوم إغلاق، مثل <br> أو <img>.'
      }
    ],
    exampleCode: `<!-- An element composed of start tag, content, and end tag -->
<p>This whole line is an HTML element!</p>

<!-- An empty element (no closing tag needed) -->
Line One<br>Line Two`,
    exampleExplanation: 'The code demonstrates an ordinary paragraph element, followed by a self-closing/empty `<br>` tag which forces the text into a newline on the browser.',
    exampleExplanationHa: 'Wannan yana nuna cikakken paragraph element, sannan kuma tag din `<br>` mai raba layi wacce ba ta bukatar rufewa.',
    exampleExplanationAr: 'يوضح الكود عنصر فقرة عادي، يليه وسم سطر جديد `<br>` الذي يفرض انتقال النص إلى سطر جديد دون الحاجة إلى وسم إغلاق.',
    quizQuestions: [
      {
        id: 'q1-2-1',
        type: 'match-items',
        prompt: 'Match the HTML concept to its correct representation:',
        explanation: 'Opening tags look like <p>, closing tags have a forward slash </p>, and empty elements do not need closing tags like <br>.',
        pairs: [
          { left: 'Opening Tag', right: '<body>' },
          { left: 'Closing Tag', right: '</body>' },
          { left: 'Empty Element', right: '<br>' },
          { left: 'Element Content', right: 'Hello World' }
        ]
      },
      {
        id: 'q1-2-2',
        type: 'fill-in-the-blank',
        prompt: 'To close a tag in HTML, you use a forward slash character inside the tag, which is the <blank> symbol.',
        explanation: 'The backslash is incorrect; HTML uses the forward slash (/) to close elements.',
        template: 'The character used to close an element tag is <blank>.',
        correctKeywords: ['/', 'forward slash', 'slash']
      }
    ]
  },
  {
    id: 'l1-3',
    level: 1,
    title: 'Basic Structure',
    titleHa: 'Tsarin Ginin Shafin HTML',
    titleAr: 'الهيكل الأساسي للصفحة',
    readTime: '7 min read',
    analogy: {
      object: 'A Letter Template ✉️',
      objectHa: 'Tsarin Wasika ✉️',
      objectAr: 'قالب الرسالة ✉️',
      analogyText: 'Every official letter has an outer envelope (`<html>`), an intro section for stamps/metadata (`<head>`), and the actual written letter document body (`<body>`). An HTML file structured is just like that envelope!',
      analogyTextHa: 'Kowace wasika tana da babban ambulon (`<html>`), head don stamp/metadata (`<head>`), da kuma wasikar kanta mai dauke da sako a ciki (`<body>`).',
      analogyTextAr: 'كل رسالة رسمية تحتوي على ظرف خارجي (`<html>`)، قسم تمهيدي للطوابع والبيانات الصادرة (`<head>`)، والرسالة المكتوبة الفعلية المحتواة في المتن (`<body>`).'
    },
    simpleExplanation: 'To draft a fully compatible HTML webpage, there is an official template structure. It starts with `<!DOCTYPE html>`, wrapping everything in tag `<html>`. The file splits into two direct parts: \n- **Head (`<head>`)**: Contains secret instructions, links to fonts/CSS styles, and the webpage title displayed in the tab. \n- **Body (`<body>`)**: Contains all visible elements (paragraphs, titles, images, boards).',
    simpleExplanationHa: 'Don rubuta shafin HTML na kwarai, akwai tsarin gida da kowa ke bi. Yana farawa da `<!DOCTYPE html>`, sannan a saka komai a cikin `<html>`. Shafi ya kasu kashi biyu: **Head (<head>)** mai dauke da bayanan boye, da **Body (<body>)** wanda aka fi sani da jikin shafi.',
    simpleExplanationAr: 'لصياغة صفحة ويب متوافقة بالكامل، هناك وثيقة هيكلية رسمية. تبدأ بالإعلان `<!DOCTYPE html>`، متبوعة بعنصر الجذر `<html>`. ثم تنقسم الصفحة إلى قسمين رئيسيين: الأب وهو الرأس `<head>` ويشمل الكواليس، والمتن `<body>` ويشمل المحتوى المرئي.',
    keyConcepts: [
      {
        term: '<!DOCTYPE html>',
        def: 'Tells the browser that this is a modern HTML5 page.',
        defHa: 'Yana shaida wa browser cewa wannan shafin HTML5 ne na zamani.',
        defAr: 'يعلم المتصفح كود صفحة الـ HTML5 الحديث.'
      },
      {
        term: '<html>',
        def: 'The root element wrapping all other content on the entire page.',
        defHa: 'Uwar tag dake nade dukkan abubuwan da ke jikin shafin yanar gizo.',
        defAr: 'العنصر الجذري الذي يغلف جميع محتويات الصفحة بأكملها.'
      },
      {
        term: '<title>',
        def: 'The title of the webpage that appears inside the browser tab.',
        defHa: 'Sunan shafin yanar gizo da ke bayyana a saman tab na browser.',
        defAr: 'عنوان صفحة الويب الذي يظهر داخل علامة تبويب المتصفح.'
      }
    ],
    exampleCode: `<!DOCTYPE html>
<html>
<head>
    <title>Awesome Webpage</title>
</head>
<body>
    <h1>Welcome, Learner!</h1>
    <p>We are building real structures here.</p>
</body>
</html>`,
    exampleExplanation: 'The elements `html`, `head`, `title`, and `body` make up the core nested layers of standard webpage templates.',
    exampleExplanationHa: 'Abubuwan `html`, `head`, `title`, da `body` suna kafa ginin tubalan shafukan yanar gizo.',
    exampleExplanationAr: 'تشكل العناصر `html` و `head` و `title` و `body` الطبقات الهيكلية الأساسية المترابطة لأي شقة ويب.',
    quizQuestions: [
      {
        id: 'q1-3-1',
        type: 'multiple-choice',
        prompt: 'Which tag serves as the root container containing all other elements of an HTML page?',
        explanation: 'Every element in an HTML document must fit comfortably inside the root <html> tags.',
        options: ['<head>', '<body>', '<html>', '<meta>'],
        correctAnswer: '<html>'
      },
      {
        id: 'q1-3-2',
        type: 'true-false',
        prompt: 'Content written inside the <head> tags is visible directly in the center of the viewport of the browser window.',
        explanation: 'No, the <head> element hosts metadata and the title tab. Only elements inside the <body> are printed onto the main browser viewport.',
        correctAnswer: false
      }
    ]
  },
  {
    id: 'l1-4',
    level: 1,
    title: 'The Head Section',
    titleHa: 'Sashin Head (Saman Shafin)',
    titleAr: 'قسم الرأس (Head Section)',
    readTime: '5 min read',
    analogy: {
      object: 'The Brain of a Chef 🧠',
      objectHa: 'Kwakwalwar Maika Abinci 🧠',
      objectAr: 'عقل الطاهي 🧠',
      analogyText: 'The head section is like a chef’s internal checklist: recipes, styles, and instructions. The customer inside the restaurant doesn’t see the brain cells, but they experience the delicious food (the body)!',
      analogyTextHa: 'Sashin Head shine kwakwalwar shafi. Ba kowa ke ganin sa ba, amma shi ke sarrafa yadda dukkan jikin shafin zai fito da kyau.',
      analogyTextAr: 'قسم الرأس يشبه عقل الطباخ: المكونات الخفية والوصايا والتنظيم الفني. العميل في المطعم لا يرى دماغ الشيف، ولكنه يستمتع بعرض الطعام (وهو المتن body)!'
    },
    simpleExplanation: 'The `<head>` section of an HTML document is where you define secret instructions or **metadata** about the webpage. Metadata is data about data—it doesn’t display on the viewport directly, but it specifies the character encoding, links stylesheet templates (CSS), loads JavaScript programs, and specifies the Page Title.',
    simpleExplanationHa: 'Sashen `<head>` shine gidan ajiyar boyayyen bayani ko **metadata** na shafi. Ba sa fitowa a fili, amma suna daukar muhimman abubuwa kamar yaren rubutu, salo (CSS), da sauran abubuwa.',
    simpleExplanationAr: 'قسم الرأس `<head>` هو الجزء الذي توضع فيه التعليمات والمواصفات غير المرئية أو ما يعرف بالـ **metadata** (البيانات الوصفية للتحكم وتشفير الحروف، وملفات التصميم الخارجي CSS).',
    keyConcepts: [
      {
        term: '<meta>',
        def: 'Defines character encoding (like UTF-8) and helper viewport rules for responsiveness.',
        defHa: 'Fadin yadda haruffa zasu fito da kuma kula da dacewar shafin a wayoyi.',
        defAr: 'وسم يحدد تشفير الرموز أو خصائص شاشة الجوال وتأمين تجاوب الشاشة.'
      },
      {
        term: '<link>',
        def: 'Connects the HTML document to external resource files, as stylesheet styles.',
        defHa: 'Sumpure wasu fayiloli kamar fasali ko hoton gwal ta saman tab.',
        defAr: 'ربط المستند بموارد خارجية، مثل ملفات الأنماط (CSS).'
      }
    ],
    exampleCode: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Responsive Webpage</title>
</head>`,
    exampleExplanation: 'This shows standard metadata configuration within the `<head>` block, helping the browser compile correct characters and enforce screen widths on mobile devices.',
    exampleExplanationHa: 'Wannan yana nuna tabbataccen fashewar meta details akan head don nuna dacewa a wayoyi.',
    exampleExplanationAr: 'يعرض هذا إعدادات الرأس القياسية، للحفاظ على دقة تشفير الحروف وضبط أبعاد الشاشة لأجهزة الهواتف الذكية.',
    quizQuestions: [
      {
        id: 'q1-4-1',
        type: 'multiple-choice',
        prompt: 'Which chemical tag inside the <head> segment defines the tab title text on the top browser handle?',
        explanation: 'Only the <title> tag configures the text of the browser tab.',
        options: ['<meta>', '<link>', '<title>', '<style>'],
        correctAnswer: '<title>'
      },
      {
        id: 'q1-4-2',
        type: 'fill-in-the-blank',
        prompt: 'The element used inside the head section to connect external stylesheet documents is the <blank> element.',
        explanation: 'The <link href="..."> element connects styled templates and external resources.',
        template: 'We connect external CSS files using the <blank> tag.',
        correctKeywords: ['link', '<link>']
      }
    ]
  },
  {
    id: 'l1-5',
    level: 1,
    title: 'Headings h1-h6',
    titleHa: 'Kanon Labarai (Headings h1-h6)',
    titleAr: 'العناوين h1-h6',
    readTime: '6 min read',
    analogy: {
      object: 'A Newspaper Layout 📰',
      objectHa: 'Tsarin Jarida 📰',
      objectAr: 'تنسيق الصحيفة 📰',
      analogyText: 'The main front-page headline is huge (`<h1>`). Sub-headings on major stories are intermediate (`<h2>` and `<h3>`), while minor section details are small headings (`<h4>` to `<h6>`). You will never read a newspaper where all text is the exact same size!',
      analogyTextHa: 'Babban labarin gaba na jarida yana da girman `<h1>`. Labaran cikin gida kuma `<h2>` da `<h3>`, yayin da kananun bayanai ke karkashin `<h4>` zuwa `<h6>`.',
      analogyTextAr: 'المنشيت الرئيسي في الصفحة الأولى للجريدة كبير جداً (`<h1>`). العناوين الجانبية للقصص الرئيسية متوسطة حجمها (`<h2>` و `<h3>`)، بينما التفاصيل الهامشية أصغر بكثير (`<h4>` إلى `<h6>`).'
    },
    simpleExplanation: 'HTML provides six levels of section headings: `<h1>` to `<h6>`. `<h1>` is the most important heading (usually style-rendered in massive, heavy fonts), and `<h6>` represents the smallest, least prominent subheading. Headings are crucial for SEO (Search Engine Optimization) and ease of readability—browsers read them to interpret the hierarchical layout of your page.',
    simpleExplanationHa: 'HTML yana bamu dama muyi amfani da kanun labarai masu matakan girma shida: farawa daga `<h1>` mafi girma, har zuwa `<h6>` mafi kankanta. Wadannan suna taimakawa injinan bincike (kamarsu Google) su gano mahimmancin labarun shafinka.',
    simpleExplanationAr: 'يوفر HTML ستة مستويات لعناوين الفقرات والأقسام: تتراوح من `<h1>` إلى `<h6>`. وسم `<h1>` هو العنوان الأكثر أهمية ويكون الأكبر حجماً ووزناً، بينما `<h6>` هو الأقل حجماً وتأثيراً. العناوين مهمة جداً لآليات الأرشفة (SEO) لتسهيل قراءة صفحتك وفهم محتواها.',
    keyConcepts: [
      {
        term: 'h1',
        def: 'The primary headline. Usually, there should only be one single <h1> element per webpage.',
        defHa: 'Babban taken farko. Yawanci ana sanya guda daya kacal a kowane shafi.',
        defAr: 'العنوان الرئيسي الأول. يفضل استخدام وسم <h1> واحد فقط في الصفحة الواحدة.'
      },
      {
        term: 'Semantic Hierarchy',
        def: 'Organizing content logical order (never skip from h1 to h4 directly for size preferences).',
        defHa: 'Tsara abubuwa bayan juna (kada ka tsallake daga h1 zuwa h4 kai tsaye don kawai son ragi).',
        defAr: 'التسلسل الهيكلي المنطقي (تجنب القفز من h1 مباشرة إلى h4 فقط لتصغير حجم النص).'
      }
    ],
    exampleCode: `<h1>Heading level 1 (Huge)</h1>
<h2>Heading level 2</h2>
<h3>Heading level 3</h3>
<h4>Heading level 4</h4>
<h5>Heading level 5</h5>
<h6>Heading level 6 (Tiny)</h6>`,
    exampleExplanation: 'Each heading level defines distinct architectural scale. Use headings based on document layout structure, not because of visual sizes (use CSS to change fonts size instead!).',
    exampleExplanationHa: 'Kowane h1 zuwa h6 yana da girman sa da browser ke ayyanawa. Yi amfani da su don tsara tsari ba don kawai girman rubutu ba.',
    exampleExplanationAr: 'كل مستوى عنوان يحدد دلالة هيكلية مختلفة. يجب استخدامها وفقاً لبنية المستند وليس للمظهر البصري (يمكن تغيير حجم المظهر عبر CSS دائماً).',
    quizQuestions: [
      {
        id: 'q1-5-1',
        type: 'multiple-choice',
        prompt: 'Which tag renders the least important and smallest heading?',
        explanation: '<h6> is the smallest heading, whereas <h1> is the largest and most important.',
        options: ['<h1>', '<h5>', '<h3>', '<h6>'],
        correctAnswer: '<h6>'
      },
      {
        id: 'q1-5-2',
        type: 'true-false',
        prompt: 'You should use multiple h1 tags on your webpage just because you want your ordinary paragraph text to display larger by default.',
        explanation: 'Absolutely False. Ordinary text should belong strictly to paragraphs. For size styling, rely on CSS rather than using incorrect headings tags.',
        correctAnswer: false
      }
    ]
  },
  {
    id: 'l1-6',
    level: 1,
    title: 'Paragraphs',
    titleHa: 'Sakin Layi (Paragraphs)',
    titleAr: 'الفقرات (Paragraphs)',
    readTime: '5 min read',
    analogy: {
      object: 'A Textbook Chapter 📖',
      objectHa: 'Babi na Littafi 📖',
      objectAr: 'فصل في كتاب مدرسي 📖',
      analogyText: 'Imagine reading an entire book with zero line breaks or separate sections. It would be a complete headache! Paragraph tags (`<p>`) act as the spaces that let the text breathe.',
      analogyTextHa: 'Yi tunanin karanta babban littafi babu kan layi ko hutu tsakanin jimloli. Za ka sha wahala sosai! Tag din `<p>` ke raba ayoyin don a ji dadin karantawa.',
      analogyTextAr: 'تخيل قراءة كتاب كامل لا يحتوي على فواصل أسطر أو فترات منفصلة. سيكون ذلك متعباً جداً! وسوم الفقرات (`<p>`) تعمل كالفجوات المنظمة التي تسمح للنص بالتنفس.'
    },
    simpleExplanation: 'The HTML `<p>` element defines a **paragraph**. Browsers automatically output a dynamic blank margin (white space) before and after every paragraph element to keep paragraphs structured properly. \n\nRemember: your browser merges lines of text in HTML code. If you press the Enter key multiple times inside draft text, the browser ignores those white-spaces unless you structure them inside tags or use special elements like `<br>`.',
    simpleExplanationHa: 'Tag din `<p>` tana ayyana **sakin layi**. Browsers suna raba rubuta da sarari ta atomatik don nuna inda aya ta tsaya da inda sabuwa ta fara. Kada ka manta, danna Enter sau dubu a code dinka ba zai raba layi a browser ba, sai ka yi amfani da tags.',
    simpleExplanationAr: 'يحدد عنصر الـ `<p>` في الـ HTML **الفقرة**. يضيف المتصفح تلقائياً هوامش فارغة قبل وبعد كل فقرة لتنظيمها وعرضها بشكل جميل ومريح للعين. المتصفح يتجاهل الفراغات الإضافية المصممة عبر زر الدخول (Enter) ما لم يتم تأطيرها بالرموز المناسبة.',
    keyConcepts: [
      {
        term: 'p',
        def: 'The paragraph tag. Block-level element that always starts on a brand-new line.',
        defHa: 'Tag din sakin layi. Tana fara rubutu a sabon layi koyaushe.',
        defAr: 'وسم الفقرة. عنصر على مستوى الكتلة يبدأ دائماً بسطر مستقل جديد.'
      },
      {
        term: 'White space collapse',
        def: 'The browser mechanism of collapsing multiple layout empty spaces or breaks into a single space.',
        defHa: 'Hadin gwiwa na browser na tattara fili da yawa dake code zuwa sarari guda daya.',
        defAr: 'آلية المتصفح لدمج الفراغات أو النزول المتعدد بالسطر وتحويلهم إلى فراغ واحد.'
      }
    ],
    exampleCode: `<p>This is paragraph number one.</p>
<p>This is paragraph number two. It automatically splits onto a new line!</p>`,
    exampleExplanation: 'The paragraphs automatically split with standard browser margins.',
    exampleExplanationHa: 'Wadannan paragraphs guda biyu zasu fito dauke da sarari na tazarar tazarar daban-daban a jiki.',
    exampleExplanationAr: 'تنفصل الفقرات الموضحة تلقائياً مع وجود مساحات فارغة بينية يحددها نموذج التنسيق الافتراضي للمتصفح.',
    quizQuestions: [
      {
        id: 'q1-6-1',
        type: 'multiple-choice',
        prompt: 'What element is used to insert a single-line break without starting a new visual paragraph?',
        explanation: 'The <br> tag allows you to perform structural line-breaks instantly inside text.',
        options: ['<break>', '<p>', '<br>', '<lb>'],
        correctAnswer: '<br>'
      },
      {
        id: 'q1-6-2',
        type: 'true-false',
        prompt: 'If you type five empty lines inside your HTML paragraph code using your enter keyboard, the browser will output all five line breaks.',
        explanation: 'False. Browsers collapse multiple formatting whitespace entries into a single space when rendering.',
        correctAnswer: false
      }
    ]
  },
  {
    id: 'l1-7',
    level: 1,
    title: 'Formatting Basics',
    titleHa: 'Kananun Tsare-Tsaren Rubutu',
    titleAr: 'تنسيق النصوص الأساسي',
    readTime: '5 min read',
    analogy: {
      object: 'Highlighting Marker 🖍️',
      objectHa: 'Alƙalamin Jan-Layi 🖍️',
      objectAr: 'قلم التظليل اللامع 🖍️',
      analogyText: 'Formatting basic text is like using colorful highlighters and pens inside a school workbook to mark important keywords, underline definitions, or bold key parameters!',
      analogyTextHa: 'Ado na rubutu yana kama da amfani da alƙalamin fenti don jawo hankali kan wasu kalmomi na musamman a cikin littafin Makaranta.',
      analogyTextAr: 'تنسيق النصوص يشبه تماماً تشكيل العبارات واستخدام أقلام تظليل ملونة داخل كراستك الجامعية لجذب العيون لأهم المفاهيم والأرقام!'
    },
    simpleExplanation: 'HTML contains several specialized inline elements to format text styles directly without manual external styling. \n\nSome popular markup elements include: \n- `<b>` or `<strong>` to make text **heavy and bold** \n- `<i>` or `<em>` to make text *italic and slanted* \n- `<u>` to mark text with an horizontal underline.',
    simpleExplanationHa: 'HTML yana dauke da wasu tags na musamman wadanda ke ba mu damar sanya wa rubutu ado kai tsaye. Alal misali: `<b>` ko `<strong>` don sanya rubutu kauri (bold), `<i>` ko `<em>` don karkatar da shi (italic).',
    simpleExplanationAr: 'يحتوي HTML على العديد من العناصر الخاصة لتنسيق النصوص دون الحاجة لنمط خارجي. أشهرها: `<b>` أو `<strong>` لعرض الكلمات بخط عريض، ووسم `<i>` أو `<em>` لإمالة الخط، ووسم `<u>` لوضع خط تحت الكلمات.',
    keyConcepts: [
      {
        term: '<b> vs <strong>',
        def: '<b> makes text bold. <strong> is semantic and signals strong structural importance (screen readers emphasize it!).',
        defHa: '<b> yana kaurara rubutu. <strong> shi ma yana nuna muhimmancin kalmar ga injinan bincike.',
        defAr: 'وسم <b> يسمن الخط، بينما <strong> يعطي أهمية دلالية قوية في محركات البحث وقوارئ الشاشة.'
      },
      {
        term: '<i> vs <em>',
        def: '<i> slants text visually. <em> represents emphasized stress on speech.',
        defHa: '<i> yana karkatar da rubutu, yayin da <em> ke nuna jaddada fada akan kalmar.',
        defAr: 'وسم <i> يميل الكلمة بصرياً، بينما <em> يركز على شدة النطق والاهتمام اللغوي.'
      }
    ],
    exampleCode: `<p>This is <b>bold</b> text.</p>
<p>This is <i>italicized</i> emphasis.</p>
<p>These tags can be <b><i>nested together</i></b>!</p>`,
    exampleExplanation: 'You can nest formatting elements together. Just make sure you close the nested tags in the correct reverse order (the last tag opened must be closed first!).',
    exampleExplanationHa: 'Za a iya hada tags daban daban a cikin juna matukar an rufe su a jere na dacewa.',
    exampleExplanationAr: 'يمكن دمج وتداخل الأوسم معاً. تأكد فقط من إغلاق الوسوم بشكل عكسي صحيح (الوسم المكتوب آخراً يُغلق أولاً).',
    quizQuestions: [
      {
        id: 'q1-7-1',
        type: 'multiple-choice',
        prompt: 'To show text in bold with maximum semantic importance for accessibility, which tag is preferred?',
        explanation: 'While <b> makes text bold visually, <strong> provides heavy visual styling AND accessibility semantic importance.',
        options: ['<b>', '<i>', '<strong>', '<u>'],
        correctAnswer: '<strong>'
      },
      {
        id: 'q1-7-2',
        type: 'true-false',
        prompt: 'To create bold italic text, nesting `<p><b><i>Slanted Bold</i></b></p>` is a valid tags structure.',
        explanation: 'Yes! The opening tags order [p -> b -> i] matches the reverse closing order [i -> b -> p] perfectly.',
        correctAnswer: true
      }
    ]
  },
  {
    id: 'l1-8',
    level: 1,
    title: 'Comments',
    titleHa: 'Kalaman Boye (Comments)',
    titleAr: 'التعليقات (Comments)',
    readTime: '5 min read',
    analogy: {
      object: 'Sticky Notes for Yourself 📝',
      objectHa: 'Kanun Bayani na Kai 📝',
      objectAr: 'الملصقات الورقية الجانبية للمبرمج 📝',
      analogyText: 'Imagine putting a sticky note on a physical painting to explain what frame color you want to use next week. The visitors looking at the final displayed museum wall won’t see the note, but other artists in the workshop will!',
      analogyTextHa: 'Wannan kamar sanya takarda ce ta tuna-baya a jikin bango don murnar wani abu na musamman. Masu kallon hoton ba zasu ga rubutun ba, sai dai kawai kai da abokan aikinka.',
      analogyTextAr: 'تخيل إضافة ملاحظة ورقية صغيرة على لوحة معلقة لتذكر نفسك ما لونه الذي ستختاره الأسبوع القادم. زوار المعرض لن يرونها، لكن زملائك في الورشة يقرؤونها بوضوح!'
    },
    simpleExplanation: 'HTML **Comments** are used to leave clear explanation notes directly in the code. Comments are NOT displayed in the browser viewport—they exist entirely for the developer which writes or edits of the document. Comments can also be used to quickly switch off/ignore segments of code for debugging. \n\nAn HTML comment starts with `<!--` and ends with `-->`.',
    simpleExplanationHa: 'Ana amfani da **Comments** don barin rubutu na tunatarwa a cikin code dinka. Ba sa fitowa kwata-kwata a jikin shafin yanar gizo ga masu kallo. Ana amfani dasu don yiwa kai ko wasu mambobin kungiyar ka bayani.',
    simpleExplanationAr: 'تُستخدم **التعليقات** في HTML لترك ملاحظات تفسيرية واضحة مخصصة للمطورين داخل ملف الكود. التعليقات لا يعرضها المتصفح في الصفحة بشكل نهائي. تبدأ التعليقات بـ `<!--` وتنتهي بـ `-->`.',
    keyConcepts: [
      {
        term: 'Syntax',
        def: 'Starts with <!-- and ends with -->. Anything nested within is hidden.',
        defHa: 'Yana farawa da <!-- sannan ya kare da -->. Duk abun da ke ciki na a ruffe.',
        defAr: 'يبدأ بـ <!-- وينتهي بـ -->. يُخفى أي شيء يقع بينهما.'
      },
      {
        term: 'Debugging',
        def: 'Using comments to temporarily disable certain rows of code during layout testing.',
        defHa: 'Amfani da comments don hana wasu sassan code aiki na dan lokaci don gwaje-gwaje.',
        defAr: 'ميزة استخدام التعليقات لإيقاف تفعيل أسطر من الكود مؤقتاً لاختبار سلامة الصفحة.'
      }
    ],
    exampleCode: `<!-- This heading is visible -->
<h1>Learn HTML</h1>

<!--
<h4>This paragraph is commented out!</h4>
<p>The browser will completely ignore this whole section</p>
-->`,
    exampleExplanation: 'The code hides the h4 and paragraph using the comment wrappers, rendering only the h1 visible.',
    exampleExplanationHa: 'Browser zai boye h4 din sannan kuma ya fito da babbar heading ta h1 kacal.',
    exampleExplanationAr: 'يخفي الكود السطر h4 والفقرة المرافقة بوضعهم داخل وسم التعليقات، ويعرض فقط العنوان h1.',
    quizQuestions: [
      {
        id: 'q1-8-1',
        type: 'multiple-choice',
        prompt: 'Which tag correctly opens and closes an HTML comment?',
        explanation: 'HTML comments must belong strictly to structural syntax open with <!-- and close with -->.',
        options: [
          '// This is a comment',
          '/* This is a comment */',
          '<!-- This is a comment -->',
          '<comment>This is a comment</comment>'
        ],
        correctAnswer: '<!-- This is a comment -->'
      },
      {
        id: 'q1-8-2',
        type: 'true-false',
        prompt: 'HTML comments can be written across multiple lines of your file as long as everything fits within the correct wrappers.',
        explanation: 'True. Standard HTML comment tags support multiple line blocks of code natively.',
        correctAnswer: true
      }
    ]
  },
  {
    id: 'l1-9',
    level: 1,
    title: 'Attributes',
    titleHa: 'Karin Bayanai (Attributes)',
    titleAr: 'خصائص العناصر (Attributes)',
    readTime: '6 min read',
    analogy: {
      object: 'A Smart Keycard 💳',
      objectHa: 'Katin Shiga na Musamman 💳',
      objectAr: 'بطاقة المفتاح الذكي 💳',
      analogyText: 'An attribute is like a smart keycard attached to a door element. The card has attributes (e.g. `access-level="VIP"`, `key-id="901"`). The door is still a door, but the attributes give it specific identities and options!',
      analogyTextHa: 'Attributes suna kama da tabbatattun bayanan katin shiga. Tag dinka tana dauke da kebantattun bayanai wadanda ke canza yadda zata yi aiki.',
      analogyTextAr: 'الخاصية (Attribute) مثل بطاقة دخول ذكية ملتصقة بباب الغرفة. البطاقة تحتوي تفاصيل مثل (`level="VIP"`, `id="9"`). الباب يظل باباً ولكن الخاصية منحته صلاحية وتميزاً!'
    },
    simpleExplanation: 'All HTML elements can have **Attributes**. Attributes provide additional settings and configuration details about an HTML element. \n\nAttributes are always declared in the **start tag** (never inside the closing tag). They usually come in name/value pairs: `name="value"`. \n- For example, links need an `href` attribute specifying the destination URL: `<a href="https://ubaidutech.com">`.',
    simpleExplanationHa: 'Dukkan alamun HTML (elements) na iya samun **Attributes**. Suna ba da karin bayani dangane da yadda element dinka zai yi aiki ko nuna kansa. Koda yaushe ana rubuta su a tag na farko.',
    simpleExplanationAr: 'يمكن لجميع عناصر الـ HTML امتلاك **خصائص (Attributes)**. توفر الخصائص ميزات إضافية لضبط سلوك ووجهة العناصر ومصادرها. تُكتب دائماً في **وسم البداية** كاسم وقيمة: `name="value"`. مثل السعر والمسار أو الروابط.',
    keyConcepts: [
      {
        term: 'href',
        def: 'Specific anchor attribute that contains the URL destination for links.',
        defHa: 'Mahaifiyar tag dake dauke da adireshin yanar gizo inda za a tafi idan aka danna.',
        defAr: 'خاصية عنصر الرابط وتحتوي عنوان الويب الجغرافي المستهدف للتحويل.'
      },
      {
        term: 'src',
        def: 'Specific image attribute specifying the filename path of the image.',
        defHa: 'Hanyar fayil din hoto wanda tag din <img> zata fito da shi.',
        defAr: 'خاصية حدد مصدر مسار ملف الصورة لعرضها.'
      }
    ],
    exampleCode: `<a href="https://ubaidutech.com" target="_blank">Visit Ubaidutech</a>
<img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=300" alt="Tech Screen">`,
    exampleExplanation: 'The `href`, `target`, `src`, and `alt` properties are examples of indispensable attributes that configure the URL, links target, photo URL, and fallback text respectively.',
    exampleExplanationHa: 'Wadannan `href` da `src` sune misalan attributes wadanda ke hada mahaifa da kuma hotuna a shafin yanar gizo.',
    exampleExplanationAr: 'عناصر كود الروابط تتسلح بالـ `href` والهدف `target` بينما تستعين الصورة بمسار المورد `src` والبديل `alt` لإكمال وجهتم وصورتهم بنجاح.',
    quizQuestions: [
      {
        id: 'q1-9-1',
        type: 'multiple-choice',
        prompt: 'What attribute is used to provide an alternative tooltip or screen-reader text for an image if the image fails to load?',
        explanation: 'The "alt" attribute defines alternative descriptive text for active search engines and screen-readers.',
        options: ['src', 'alt', 'href', 'title'],
        correctAnswer: 'alt'
      },
      {
        id: 'q1-9-2',
        type: 'true-false',
        prompt: 'Attributes must be placed exclusively inside the closing tag of elements, like `</p class="text-blue">`.',
        explanation: 'False. Attributes are strictly configured inside the initial opening tag (`<p class="text-blue">`).',
        correctAnswer: false
      }
    ]
  },

  // --- LEVEL 2 ---
  {
    id: 'l2-1',
    level: 2,
    title: 'Bold & Italic',
    titleHa: 'Kauri & Karkata (Bold & Italic)',
    titleAr: 'الخط العريض والمائل (Bold & Italic)',
    readTime: '5 min read',
    analogy: {
      object: 'A Megaphone and Whisper 📣',
      objectHa: 'Lasifikar Jaddadawa da Rada 📣',
      objectAr: 'مكبر الصوت والهمس البليغ 📣',
      analogyText: 'Strong bold text is like using a megaphone to shout keyword importance, while italics are like an elegant whisper, highlighting subtle expressions or foreign dictionary terms.',
      analogyTextHa: 'Rubutu mai kauri kamar amfani da lasifika ne don bayyani mai karfi, yayin da karkataccen rubutu kamar rada ne na nuna lafazin magana.',
      analogyTextAr: 'الخط العريض (Bold) أشبه بجهاز مكبر الصوت لجذب الأسماع للأهم، بينما المائل (Italic) يمثل الهمس التعبيري لتحديد نغمة معينة أو إدخال مصطلح أجنبي.'
    },
    simpleExplanation: 'In Level 1 formatting, you encountered `<b>` and `<i>`. In modern web standards, semantic markup counts. \n- Use `<strong>` when a segment of text holds extreme **importance or urgency**. \n- Use `<em>` (Emphasis) to alter the tone of pronunciation. \n\nBrowsers will visually show `<strong>` as bold and `<em>` as italics by default, but search engines and auxiliary readers (for impaired users) interpret them with specific phonetic stresses.',
    simpleExplanationHa: 'A cikin manyan tsarin rubutu, akwai bambanci tsakanin ado na jiki da sadarwa ta hankali. Ana amfani da `<strong>` da `<em>` don baka dama duka guda biyu, don dacewar injina gaba daya.',
    simpleExplanationAr: 'في لغة الويب الحديثة، ينصب التركيز على المضمون الدلالي. يُفضل استخدام وسم `<strong>` للنصوص بالغة الأهمية بدلاً من مجرد التسمين البصري بـ `<b>`، ووسم `<em>` للتأكيد والضغط اللفظي بدلاً من `<i>` المائل البسيط.',
    keyConcepts: [
      {
        term: 'em',
        def: 'Stands for Emphasized. Slants text, signaling verbal stress to voice assistants.',
        defHa: 'Domin jaddada magana. Yana karkatar da rubutu tare da canza fada a na\'urorin karatu.',
        defAr: 'وسم للتأكيد، يميل النص لغوياً ويعلم المساعدات الصوتية بالضغط على الكلمة.'
      },
      {
        term: 'strong',
        def: 'Renders thick fonts, highlighting safety warnings, critical definitions, or primary keywords.',
        defHa: 'Yana kara kauri kuma yana nuna gargadi ko muhimman kalmomi na musamman.',
        defAr: 'يعرض الخط بأقصى سمك لإظهار التحذيرات الأمنية والقواعد بالغة الأهمية.'
      }
    ],
    exampleCode: `<p>Please note: <strong>Do not touch</strong> the live electricity wires!</p>
<p>She said it was <em>extremely</em> easy to learn HTML!</p>`,
    exampleExplanation: 'The elements convey semantic messages to bots, indexers, and mobile screen-assistants.',
    exampleExplanationHa: 'Wannan yana bayar da misali na amfani da `strong` da `em` a rubutun yau da kullum.',
    exampleExplanationAr: 'تخبر هذه العناصر قوارئ الشاشة بطريقة نطق مختلفة تعكس الأهمية والتوتر اللفظي.',
    quizQuestions: [
      {
        id: 'q2-1-1',
        type: 'multiple-choice',
        prompt: 'Which HTML element chemically defines semantic emphasized text?',
        explanation: 'While <i> causes italics, the <em> element represents semantic emphasized formatting.',
        options: ['<i>', '<slant>', '<em>', '<italic>'],
        correctAnswer: '<em>'
      },
      {
        id: 'q2-1-2',
        type: 'true-false',
        prompt: 'To define bold text, only the `<b>` tag is valid; the `<strong>` tag is not standard HTML.',
        explanation: 'False. `<strong>` is completely standard and highly recommended for semantic and accessible bold layouts.',
        correctAnswer: false
      }
    ]
  },
  {
    id: 'l2-2',
    level: 2,
    title: 'Added & Removed Text',
    titleHa: 'Rubutun Ragi & Karin Rubutu (ins & del)',
    titleAr: 'النصوص المضافة والمحذوفة (ins & del)',
    readTime: '5 min read',
    analogy: {
      object: 'A Editor Redlining ✍️',
      objectHa: 'Aikin Gyaran Edita ✍️',
      objectAr: 'محرر تصليح المسودات ✍️',
      analogyText: 'Imagine checking an draft contract paper. The editor draws a red strike-through line on deleted rows (`<del>`), and inserts the updated terms using a green double-underline mark (`<ins>`). It lets readers inspect every modification!',
      analogyTextHa: 'Wannan kamar lokacin da kake aikin gyara rubutu a takarda ne. Kana jan layi a karkashin rubutun ragi, sannan ka sake shigar da sabo daban a karkashin rubutun kari.',
      analogyTextAr: 'تخيل مراجعة مسودة عقد. يقوم المصحح بشطب الكلمات الملغاة بخط عرضي (`<del>`)، ويكتب الإضافات الجديدة المسند عليها خط سفلي (`<ins>`). يتيح للقارئ تتبع كل تعديل!'
    },
    simpleExplanation: 'HTML provides standard Tags to show revisions and modifications in webpages. \n- `<del>` defines **deleted** or removed text. Browsers visually draw a strike-through crossline on the text. \n- `<ins>` defines **inserted** text. Browsers represent it with a clean bottom underline. \n\nThese elements are incredible for documenting pricing changes, blog edits, and collaborative text policies.',
    simpleExplanationHa: 'HTML yana ba mu tags don nuna gyare-gyare: `<del>` don rubutun da aka share (za a ja layi a kan sa), da kuma `<ins>` domin rubutun da aka kara ko aka musanya.',
    simpleExplanationAr: 'يوفر HTML وسوماً قياسية لعرض المراجعات والتعديلات التاريخية في النصوص. وسم `<del>` يمثل النصوص المحذوفة (يظهر فوقه خط شطب)، وسم `<ins>` للمضاف حديثاً (سيتسطر أسفله خط تلقائي).',
    keyConcepts: [
      {
        term: 'del',
        def: 'Stands for Deleted. Represents text which has been removed.',
        defHa: 'Yana nufin gogewa ko soke rubutu don a gani an canza shi.',
        defAr: 'اختصار لـ Deleted، يمثل الكلمات التي تم التراجع عنها أو حذفها.'
      },
      {
        term: 'ins',
        def: 'Stands for Inserted. Marks newly added information.',
        defHa: 'Yana nufin shigar da sabon rubutu don a gani a matsayin ruyerwa.',
        defAr: 'اختصار لـ Inserted، يعبر عن المعلومات المضافة لاحقاً للتصحيح.'
      }
    ],
    exampleCode: `<p>The current price of this HTML course is <del>$99</del> <ins>FREE</ins>!</p>`,
    exampleExplanation: 'The old price is struck out and the new "FREE" keyword is underlined. Simple and readable!',
    exampleExplanationHa: 'Fitar da tsohon farashi dake dauke da soke layi, da kuma shigar da kalmar FREE a matsayin sabo mai layi a karkashin sa.',
    exampleExplanationAr: 'يتم تشطيب السعر القديم تلقائياً بخط أفقي ويتم تسطير كلمة "FREE" مبرزاً العرض الحصري.',
    quizQuestions: [
      {
        id: 'q2-2-1',
        type: 'multiple-choice',
        prompt: 'Which tag marks text as "deleted" by drawing a strike-through line?',
        explanation: '<del> represents deleted values. <strike> was used historically, but <del> is the modern semantic tag.',
        options: ['<remove>', '<del>', '<strike>', '<out>'],
        correctAnswer: '<del>'
      },
      {
        id: 'q2-2-2',
        type: 'true-false',
        prompt: 'To draw an underline under inserted text, the browser usually relies on the properties of the `<ins>` tag.',
        explanation: 'True. Underlining is the standard layout default styling the browser applies for <ins>.',
        correctAnswer: true
      }
    ]
  },
  {
    id: 'l2-3',
    level: 2,
    title: 'Subscript & Superscript',
    titleHa: 'Subscript & Superscript (Lambobin Kasa & Sama)',
    titleAr: 'النصوص العلوية والسفلية (Subscript & Superscript)',
    readTime: '5 min read',
    analogy: {
      object: 'A Chemistry and Math Textbook 🧪',
      objectHa: 'A littafin sinadarai ko lissafi 🧪',
      objectAr: 'كتاب كيمياء ورياضيات 🧪',
      analogyText: 'In chemistry formulas, the hydrogen molecules number sits low (`H₂O` - Subscript). In math equations, the exponent powers sit high (`X²` - Superscript). HTML structures both precisely!',
      analogyTextHa: 'Don rubuta lissafin chemistry, lambobin suna kasa (H₂O). A lissafin math kuma, exponents suna sama (x²).',
      analogyTextAr: 'في الكيمياء، يكتب عدد جزئيات الهيدروجين منخفضاً لأسفل (`H₂O` - سفلي). وفي الرياضيات، يكتب الأس مرتفعاً للأعلى (`X²` - علوي).'
    },
    simpleExplanation: 'To write proper scientific expressions, HTML provides inline formatting layers: \n- `<sub>` defines **subscript** text. It is rendered half a character height below the standard baseline and in a smaller font. \n- `<sup>` defines **superscript** text. It is printed half a character height above the average baseline.',
    simpleExplanationHa: 'Don samun damar rubuta ilimin kimiyya da lissafi ba tare da canza tsari ba, HTML yana bamu: `<sub>` na rubutun kasa, da kuma `<sup>` domin rubutun sama.',
    simpleExplanationAr: 'لوضع الحروف والأرقام في صياغتها العلمية السليمة، يوفر HTML وسوم: `<sub>` لوضع النص بشكل سفلي منخفض وخط أصغر، و `<sup>` لرفع النص لأعلى لتسهيل كتابة الجذور والأسس والتواريخ.',
    keyConcepts: [
      {
        term: 'sub',
        def: 'Subscript tag. Positioned lower than surrounding text.',
        defHa: 'Domin karkara rubutu kasa. Kamar yadda kuke gani a sinadaran H2O.',
        defAr: 'وسم النص السفلي. يوضع أدنى من النص المحيط به.'
      },
      {
        term: 'sup',
        def: 'Superscript tag. Elevated higher than normal fonts, excellent for squared formulas or footnotes.',
        defHa: 'Domin tabbatar da lambobi dake sama kamar lissafin x a matakin biyu.',
        defAr: 'وسم النص العلوي. يرتفع عن النص المعتاد، رائع لكتابة الملاحظات الهامشية أو الأسس.'
      }
    ],
    exampleCode: `<p>Water is written as H<sub>2</sub>O.</p>
<p>In mathematics, 10<sup>2</sup> equals 100.</p>`,
    exampleExplanation: 'The `2` is lowered inside the chemistry code, and elevated inside the mathematics exponent.',
    exampleExplanationHa: 'Wannan yana ba da misalan dake nuna yadda sub da sup suke sanya lambobi su canza matsuguni.',
    exampleExplanationAr: 'تتحرك الأرقام تلقائياً للأسفل في صيغة الماء، وتصعد للأعلى في عملية القوة الرياضية بمجرد تشغيل العناصر.',
    quizQuestions: [
      {
        id: 'q2-3-1',
        type: 'multiple-choice',
        prompt: 'Which HTML element is used to raise text above the writing baseline, as an exponent in math?',
        explanation: '<sup> is used for superscript (elevating text), whereas <sub> is for subscript (lowering text).',
        options: ['<sub>', '<sup-text>', '<sup>', '<above>'],
        correctAnswer: '<sup>'
      },
      {
        id: 'q2-3-2',
        type: 'true-false',
        prompt: 'To write the chemistry formula of Carbon Dioxide CO2, you should wrap the "2" inside `<sup>2</sup>`.',
        explanation: 'False. Carbon Dioxide is written CO₂ where 2 must be lowered, so `<sub>2</sub>` is the appropriate element to apply.',
        correctAnswer: false
      }
    ]
  },
  {
    id: 'l2-4',
    level: 2,
    title: 'Highlight & Preformatted',
    titleHa: 'Karin Haske & Tsarin Farko (mark & pre)',
    titleAr: 'التظليل والنص المنسق مسبقاً (mark & pre)',
    readTime: '6 min read',
    analogy: {
      object: 'A Technical Manual 📜',
      objectHa: 'Littafin Karatun Injiniya 📜',
      objectAr: 'كتيب الدليل الفني 📜',
      analogyText: '`pre` acts like an exact typewriter snapshot: every spacer and line-break is kept perfectly! While `mark` acts as a yellow translucent highlighter drawn across critical warning items.',
      analogyTextHa: 'Tag din `pre` tana aiki kamar injin buga rubutu (typewriter): tana barin kowane tazarar sarari dake cikin code. `mark` yana zana fentin haske a rubutu.',
      analogyTextAr: 'وسم `pre` يعمل كآلة كاتبة دقيقة: تجمد كل فراغ وسطر في مكانه دون إلغاء! بينما وسم `mark` يعمل كمستند تظليل أصفر بملامح حادة.'
    },
    simpleExplanation: 'HTML contains helper layout elements that serve unique purposes: \n- `<mark>` **highlights** or tags a portion of text with a high-contrast background (typically bright yellow) to emphasize relevance. \n- `<pre>` (Preformatted) displays text exactly as written in the source code. It retains **all spaces, tabs, and line breaks** exactly, using a clean Monospace font. This is incredibly useful for rendering code blocks, math tables, and ASCII text art!',
    simpleExplanationHa: 'Muna daTags guda biyu na musamman: `<mark>` yana zana fentin haske a kalma don janyo hankali kwatsam. `<pre>` kuma yana nuna rubutu daidai yadda ka tsara shi a cikin kudin rubutunka tare da adana sarari.',
    simpleExplanationAr: 'يحتوي HTML على لمسات متطورة: وسم `<mark>` يقوم بتظليل النص بخلفية ساطعة (تلوين أصفر افتراضي)، كاشفاً نقاط الأهمية القصوى. وسم `<pre>` يطبع النصوص بدقة متناهية مطابقة لشكل كتابتها دون إهمال لعلامات المسافات الطويلة أو النزول.',
    keyConcepts: [
      {
        term: 'mark',
        def: 'Highlights text. Excellent for matching target keywords in a search engine result.',
        defHa: 'Yana zana haske a jikin kalma don alamta bincike ko magana.',
        defAr: 'تظليل النص، رائع جداً لعرض الكلمات المتطابقة في نتائج محركات البحث.'
      },
      {
        term: 'pre',
        def: 'Preformatted text. Keeps layout spaces intact. Automatically applies a monospace font layout.',
        defHa: 'Amfani da wannan don nuna code ko jadawalin da ke adana layukan tazarar kwalliya.',
        defAr: 'النص المنسق مسبقاً، يحافظ على المسافة الفارغة وينتقل بالخط تلقائياً إلى عائلة الخطوط أحادية العرض.'
      }
    ],
    exampleCode: `<p>Do not forget to buy <mark>milk</mark> from the local shop.</p>

<pre>
  Line One
    Tabbed Line Two
  Line Three
</pre>`,
    exampleExplanation: 'The layout spaces of the preformatted code blocks are kept by the browser.',
    exampleExplanationHa: 'Muna da pre wacce ke barin shafukan rubutu su fito daidai duka saun mazaunin dake code.',
    exampleExplanationAr: 'يظهر النص داخل عنصر pre في سطر متباعد ومدرج للأمام بالضبط كما كُتب في المحرر دون إزاحة.',
    quizQuestions: [
      {
        id: 'q2-4-1',
        type: 'multiple-choice',
        prompt: 'Which tag displays content with all source spacing and tabulations completely intact?',
        explanation: 'Every spacing inside the <pre> tag is preserved and output exactly in monospace font.',
        options: ['<code>', '<p>', '<pre>', '<mark>'],
        correctAnswer: '<pre>'
      },
      {
        id: 'q2-4-2',
        type: 'true-false',
        prompt: 'The `<mark>` tags highlight key items by drawing a thick red visual strike-out line across the words.',
        explanation: 'False. `<mark>` highlights by drawing a colorful background behind the characters (typically yellow), not a line over them.',
        correctAnswer: false
      }
    ]
  },
  {
    id: 'l2-5',
    level: 2,
    title: 'Unordered Lists',
    titleHa: 'Jerin Abubuwa Marasa Lamba (ul)',
    titleAr: 'القوائم غير المرتبة (ul)',
    readTime: '5 min read',
    analogy: {
      object: 'A Grocery Shopping List 🛒',
      objectHa: 'Jerin Abubuwan Siyayyar Shago 🛒',
      objectAr: 'قائمة تسوق للمطبخ 🛒',
      analogyText: 'When buying apples, milk, and bread, the order doesn’t matter! You don’t need a shopping list saying "First buy bread, second buy apples". You just want bullet dots representing your shopping items. That is a `<ul>` tag!',
      analogyTextHa: 'Siyayya ta shago ba ta bukatar jerin lamba. Ko apples ne ko bread, baka bukatar ka nuna jerin lamba a gaba, kawai kana bukatar dige ne.',
      analogyTextAr: 'عند شراء التفاح والحليب والخبز، لا يهم أي نوع تشتريه أولاً! لا تحتاج قائمة ترقم الخبز أولاً والتفاح ثانياً، أنت تحتاج فقط إلى نقاط رمزية بمحتويات محددة. هذه قائمة `<ul>`!'
    },
    simpleExplanation: 'To catalog elements inside HTML, lists are essential. \n\nAn **Unordered List** defines a list where items are marked with small bullet circles. It is structured using the HTML `<ul>` tag, and each separate item in the list must be wrapped within the List Item `<li>` tag. \n\nBoth elements work as parent-child pairs.',
    simpleExplanationHa: 'Yayin jero abubuwa a dandalin HTML, muna bukatar tags daban: manyan tags domin sanar da tsari, da lambobin kowane abu da muke shigarwa a tsari na `<li>`.',
    simpleExplanationAr: 'لتصنيف وبناء لوائح المحتوى الرقمي، نستخدم القوائم. **القوائم غير المرتبة** تعرض نقاطاً دائرية سوداء صغيرة بدلاً من الترقيم العددي. وسم غلافها هو `<ul>` وداخلها يحاط كل عنصر لوحد بوسم `<li>`.',
    keyConcepts: [
      {
        term: 'ul',
        def: 'Stands for Unordered List. Container of bullet list items.',
        defHa: 'Yana nufin jeri mara lamba. Shine babban gida dake sanya dige-dige.',
        defAr: 'اختصار لـ Unordered List، الوعاء المحيط بنقاط العناصر.'
      },
      {
        term: 'li',
        def: 'Stands for List Item. Individual item blocks contained within list wrappers.',
        defHa: 'Domin kowane lissafi guda daya. Dole ka sanya shi a cikin ul ko ol.',
        defAr: 'اختصار لـ List Item، يمثل العنصر الفردي داخل القوائم.'
      }
    ],
    exampleCode: `<ul>
  <li>Apple</li>
  <li>Banana</li>
  <li>Mango</li>
</ul>`,
    exampleExplanation: 'The browser automatically adds bullet markers on each `<li>` component.',
    exampleExplanationHa: 'Wannan yana bayar da dige guda uku na daban-daban dangane da abubuwan dake shigarwa.',
    exampleExplanationAr: 'ينسق المتصفح العناصر الثلاثة تلقائياً في صفحة الويب بإدراج نقاط سوداء دائرية تسبق كل عنصر.',
    quizQuestions: [
      {
        id: 'q2-5-1',
        type: 'multiple-choice',
        prompt: 'Which HTML tag wraps all bullet item list entries as an unordered container?',
        explanation: '<ul> stands for Unordered List, which is the parent wrapper for bullet components.',
        options: ['<ol>', '<li>', '<ul>', '<list>'],
        correctAnswer: '<ul>'
      },
      {
        id: 'q2-5-2',
        type: 'true-false',
        prompt: 'It is valid and semantic to write a list item element `<li>` completely outside of `<ul>` or `<ol>` elements.',
        explanation: 'False. An `<li>` tag is a dependent child node and must reside strictly inside a parent list container.',
        correctAnswer: false
      }
    ]
  },
  {
    id: 'l2-6',
    level: 2,
    title: 'Ordered Lists',
    titleHa: 'Jerin Abubuwa Masu Lamba (ol)',
    titleAr: 'القوائم المرتبة (ol)',
    readTime: '5 min read',
    analogy: {
      object: 'A Cake Baking Recipe 🎂',
      objectHa: 'Yadda ake hada kek na biki 🎂',
      objectAr: 'وصفة خبز الكعكة 🎂',
      analogyText: 'If you want to bake a cake, the sequence is critical! You cannot apply frosting (`Step 3`) before mixing ingredients (`Step 1`). You need numbered stages to describe standard procedures, which is exactly `<ol>`!',
      analogyTextHa: 'Hada kek yana bukatar bin tsarin lamba baki daya. Baka iya sanya fenti ba tare da ka kwaba kwan murna ba. Kana bukatar lamba ta 1, 2, da 3!',
      analogyTextAr: 'إذا أردت خبز الكعك، فالخطوات المتتالية حاسمة لنجاح الطبخة! لا يمكنك وضع التزيين (الخطوة ٣) قبل عجن وخلط المكونات (الخطوة ١). تحتاج ترتيب ومراحل، وهو غرض القائمة المرتبة `<ol>`!'
    },
    simpleExplanation: 'An **Ordered List** defines a list where items are tagged with ascending numbers (1, 2, 3...) or alphabetical letters. \n\nWe structure it using the `<ol>` tag. Just like unordered lists, every individual list item must be wrapped inside the `<li>` element. The browser auto-calculates the numbers for you!',
    simpleExplanationHa: 'Sabanin jeri na baya, jerin masu lamba suna baka tsari natsattsun lambobin (1, 2, 3) karkashin babban tag din `<ol>` tare da adana li a matsayin kananun elements.',
    simpleExplanationAr: '**القوائم المرتبة** تدون العناصر بتسلسل عددي تصاعدي (1, 2, 3...) أو أبجدي. وسم البداية لها هو `<ol>` وتستخدم كالعادة وسم `<li>` لتعريف محاور ومحطات قائمتك ليتكفل المتصفح بحساب وزيادة الأرقام.',
    keyConcepts: [
      {
        term: 'ol',
        def: 'Stands for Ordered List. Automatically numbers your parent contents.',
        defHa: 'Yana nufin jeri mai lamba. Yana lissafa dukkan aikin li dake ciki.',
        defAr: 'اختصار لـ Ordered List، لتعريف الوعاء المتسلسل للقائمتك المرقمة.'
      },
      {
        term: 'type attribute',
        def: 'An optional ol attribute change numbering styles (e.g. type="A", type="I" for Roman numerals).',
        defHa: 'Karin bayanan canza siffofi zuwa rubutun lamba na roman ko haruffan a b c.',
        defAr: 'خاصية اختيارية في ol لتعديل نوع الأرقام المستهدفة (أحرف أبجدية أو أرقام رومانية).'
      }
    ],
    exampleCode: `<ol type="1">
  <li>Mix ingredients</li>
  <li>Bake in the ovens</li>
  <li>Apply sweet frosting</li>
</ol>`,
    exampleExplanation: 'The layout engine enumerates elements dynamically.',
    exampleExplanationHa: 'Wannan yana bayar da jerin lamba 1 da 2 da 3 a jikin shafin yanar gizo.',
    exampleExplanationAr: 'يعرض الكود خطوات تحضير الكعكة مرتبة بتسلسل رقمي افتراضي مبرمج يبدأ بالرقم ١.',
    quizQuestions: [
      {
        id: 'q2-6-1',
        type: 'multiple-choice',
        prompt: 'Which attribute in the `<ol>` tag can alter numbering into Roman numerals like "I, II, III"?',
        explanation: 'The "type" attribute controls whether it uses Arabic numbers, letters, or Roman numerals.',
        options: ['style', 'type', 'format', 'class'],
        correctAnswer: 'type'
      },
      {
        id: 'q2-6-2',
        type: 'true-false',
        prompt: 'If you remove an element from the center of an `<ol>` list inside code, the browser automatically recalculates and keeps numbers sequential.',
        explanation: 'True! Standard ordered lists are calculated automatically by browser render engines on load.',
        correctAnswer: true
      }
    ]
  },
  {
    id: 'l2-7',
    level: 2,
    title: 'Description Lists',
    titleHa: 'Jerin Bayanan Kalmomi (dl)',
    titleAr: 'قوائم الوصف والتعريف القاموسي (dl)',
    readTime: '7 min read',
    analogy: {
      object: 'A Glossary Dictionary 📙',
      objectHa: 'A kamus na fassara kalmomi 📙',
      objectAr: 'قاموس مصطلحات فني 📙',
      analogyText: 'Think of looking up definitions in a dictionary: they list a term in bold, and right below they have indented descriptive paragraphs of text detailing its definition.',
      analogyTextHa: 'Wannan kusan kama yake da amfani da kamus. Kowane babban kalma na fita daban sannan fassarar ta tazo a kasa.',
      analogyTextAr: 'فكر في البحث عن معاني في معجم لغوي: يظهر اللفظ الفريد أولاً متبوعاً بسرد تعريفي منزاح قليلاً لليمين في تفصيل المعنى والدلالة.'
    },
    simpleExplanation: 'HTML lists are not restricted to bullet dots or sequential numbers. A **Description List** maps key/value glossary structures. \n- `<dl>` initiates the Description List. \n- `<dt>` represents the **Description Term** keyword. \n- `<dd>` holds the **Description Definition** paragraph of details.',
    simpleExplanationHa: 'Muna da tsari na daban wanda baya jera lamba ko dige amma yana jera sunan kalma tare da fassarar ta. `<dl>` shine babban tag din, `<dt>` na kalma, da `<dd>` domin bayyanawa.',
    simpleExplanationAr: 'تسمح **قوائم الوصف** بتكوين قائمة المصطلحات والتفاسير. لا تعرض أرقاماً بل تصتف كأزواج دلالية. وسم البداية هو `<dl>` والاسم أو اللفظ المحوري يحميه وسم `<dt>` والتعريف يشرحه وسم `<dd>`.',
    keyConcepts: [
      {
        term: 'dl',
        def: 'Description list parent element wrapper.',
        defHa: 'Babban gidan jeri na fassarar kalmomi.',
        defAr: 'وعاء البدء لقائمة التوصيف الدلالية.'
      },
      {
        term: 'dt',
        def: 'Description Term. The word being defined.',
        defHa: 'Kalmar da kake son yiwa fassara ko bayyana.',
        defAr: 'عنصر المصطلح أو الاسم المستهدف تعريفه.'
      },
      {
        term: 'dd',
        def: 'Description Detail representation content.',
        defHa: 'Abinda kalmar ke nufi ko Karin bayanin ta.',
        defAr: 'محتوى ونصوص وصف المصطلح.'
      }
    ],
    exampleCode: `<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language</dd>
  <dt>CSS</dt>
  <dd>Cascading Style Sheets</dd>
</dl>`,
    exampleExplanation: 'The layout automatically indents the details block on `<dd>` elements.',
    exampleExplanationHa: 'Browser yana sanya dt ya matsa kusa sannan dd ya fito a tsaye tsari na musamman.',
    exampleExplanationAr: 'يهيكل المتصفح الكلمات ويترك مساحة إضافية فارغة تزيح التعريفات dd إلى اليمين بطريقة القواميس المنظمة.',
    quizQuestions: [
      {
        id: 'q2-7-1',
        type: 'multiple-choice',
        prompt: 'Which HTML tag acts as the "Description Term" inside a description container list?',
        explanation: '<dt> is the tag representing the target Word/Term, while <dd> handles the description detail/definition.',
        options: ['<dl>', '<dt>', '<dd>', '<desc>'],
        correctAnswer: '<dt>'
      },
      {
        id: 'q2-7-2',
        type: 'true-false',
        prompt: 'Inside a description list dl, you can have multiple description definitions dd tags associated with a single term dt.',
        explanation: 'True! If a glossary term dt has multiple meanings, you can write multiple dd details beneath that single dt block.',
        correctAnswer: true
      }
    ]
  },
  {
    id: 'l2-8',
    level: 2,
    title: 'Nested Lists',
    titleHa: 'Jerin Cikin Gida (Nested Lists)',
    titleAr: 'القوائم المتداخلة (Nested Lists)',
    readTime: '8 min read',
    analogy: {
      object: 'A Multi-tier Folder Explorer 📂',
      objectHa: 'Fayilolin Cikin Juna na Wayar salula 📂',
      objectAr: 'مستكشف الملفات متعدد الطبقات 📂',
      analogyText: 'Inside a hard drive folders explorer, you have a top-level directory (`Documents`). Inside it, you open another folder (`Work`). Inside `Work`, you have specific files. This nesting of folders is just like inserting lists inside lists!',
      analogyTextHa: 'Mafi yawancin folder dake cikin babban fayil din kowa yana dauke da wasu kananun foldoji a ciki. Sanya list a cikin wani list din na aiki kamar haka.',
      analogyTextAr: 'داخل حاسوبك، تملك مجلداً رئيسياً باسم (`الكتب`). وبفتحه تكتشف مجلداً فرعياً باسم (`كتاب كود`). وبداخله مستنداتك. تداخل القوائم يكرر نفس فكرة المجلدات المتفرعة!'
    },
    simpleExplanation: 'Nesting means placing one element inside another. In HTML, you can write a whole child list inside a single list item `<li>` of another parent list. \n\nThis is incredibly useful for structure navigation menus, sitemaps, index breakdowns, and multi-tier categorized outlines. Ensure the closing tag of your parent element stays solid.',
    simpleExplanationHa: 'Nesting yana nufin shigar da list a cikin wani list din daban don samun tsari na lamba ko rassa. Tabbatar ka sanya child list din baki daya a cikin ramin `<li>` na parent list din don kada code din ya baci.',
    simpleExplanationAr: 'يعني التداخل وضع عنصر قائمة بالكامل في قلب عنصر قائمة آخر. لعل أبرز تطبيقاته هي قوائم التنقل والروابط متعددة الأفرع ومسارات خرائط المواقع.',
    keyConcepts: [
      {
        term: 'Nesting Structure',
        def: 'Writing list structures inside another list item element to represent sub-levels.',
        defHa: 'Rubuta hadadden jeri a cikin dayan tag domin samun rassa.',
        defAr: 'إنشاء وصياغة قوائم تحتية داخل عناصر قائمة أصلية لتوليد الهياكل الفرعية.'
      }
    ],
    exampleCode: `<ul>
  <li>Beverages
    <ul>
      <li>Coffee</li>
      <li>Tea</li>
    </ul>
  </li>
  <li>Snacks</li>
</ul>`,
    exampleExplanation: 'Notice that the sub `<ul>` container is embedded inside the `Beverages` list item element.',
    exampleExplanationHa: 'Wannan yana bayar da damar ganin Coffee da Tea a matsayin rassa karkashin Beverages.',
    exampleExplanationAr: 'تحيط القائمة الفرعية بالقهوة والشاي، مستندةً داخل وسم `<li>` الخاص بـ (Beverages) قبل إغلاقه.',
    quizQuestions: [
      {
        id: 'q2-8-1',
        type: 'multiple-choice',
        prompt: 'Where must a nested list be written inside a parent list structures?',
        explanation: 'A nested list must be structurally placed inside a list item <li> element of the parent list to stay valid.',
        options: [
          'Directly after the closing </ul> tag',
          'Inside a list item <li> element',
          'Directly between two closed </li> and <li> tags',
          'Before the opening <ul> tag'
        ],
        correctAnswer: 'Inside a list item <li> element'
      },
      {
        id: 'q2-8-2',
        type: 'true-false',
        prompt: 'Browsers automatically change the bullet style (e.g. from solid disc to empty circle) if you nest unordered lists.',
        explanation: 'True. Browsers apply custom nested indentation and bullet types automatically as depth increases.',
        correctAnswer: true
      }
    ]
  },
  {
    id: 'l2-9',
    level: 2,
    title: 'Special Characters',
    titleHa: 'Haruffa na Musamman',
    titleAr: 'الرموز والرموز الخاصة بالطاقات',
    readTime: '8 min read',
    analogy: {
      object: 'Secret Key Code Combinations 🔐',
      objectHa: 'Makullan boyayyen bayani 🔐',
      objectAr: 'مفاتيح الشفرة السرية 🔐',
      analogyText: 'If you want to type the `<` symbol in text, the browser thinks you are starting a tag! You need helper key codes (just like typing a password combination) to output it safely on screen.',
      analogyTextHa: 'Matukar kana son rubuta alamar kasan lamba ko baka `<` a shafinka, browser zata dauka rubuta tag kake son yi. Kana bukatar wasu lambobi na boye.',
      analogyTextAr: 'لو كتبت الرمز `<` في منتصف الحديث، يعتقد المتصفح أنك تشرع في إنشاء وسم جديد! أنت بحاجة إلى شفرة حماية تخبر المتصفح بعرضه كرمز خالص دون لبس.'
    },
    simpleExplanation: 'Some characters have special meanings in HTML (like `<` or `>`). Web browsers will interpret them as tags if typed directly. To resolve this, HTML provides **entities**—safe abbreviations or numbers representing symbols on rendering. \n\nAn entity always begins with an ampersand `&` and terminates with a semicolon `;`. \n- Use `&lt;` for Less Than `<`. \n- Use `&gt;` for Greater Than `>`. \n- Use `&amp;` for Ampersand `&`. \n- Use `&nbsp;` for a Non-breaking Space.',
    simpleExplanationHa: 'Idan kana son yin amfani da alamomin HTML a matsayin rubutu na yau da kullum, dole ka yi amfani da canjin haruffa: kamar `&lt;` don kasa da, da `&gt;` don sama da. Suna farawa da `&` sannan su kare da `;`.',
    simpleExplanationAr: 'تمتلك بعض الرموز استخدامات سيادية وحقوق دلالية في نظام HTML. لعرض مثل هذه الشارات الفنية دون حدوث خطأ برمجي، نوفر ترميزاً رمزياً للوصول الآمن للرمز المطلوب. يبدأ الترميز الحارس بـ `&` وينتهي بـ `;`.',
    keyConcepts: [
      {
        term: 'Entity Linkage',
        def: 'Formatting of special html elements as "&entity;".',
        defHa: 'Siffar hada haruffan lambobin fasali dake dandalin yanar gizo.',
        defAr: 'ترجمة وصياغة الرموز المخصصة بدقة في نظام الكود.'
      },
      {
        term: '&nbsp;',
        def: 'Non-breaking space. Forces the browser to keep consecutive text inline and blank spaces intact.',
        defHa: 'Saka sarari na tursasawa wanda browser canza ba zata iya canzawa ba.',
        defAr: 'مسافة غير قابلة للكسر والتبديد، تفرض مسافة إضافية بين الكلمات.'
      }
    ],
    exampleCode: `<p>To start a paragraph, write the opening tag as: &lt;p&gt;</p>
<p>Copyright symbol of Dev1 is &copy; 2026.</p>`,
    exampleExplanation: 'The code prints `<p>` and the copyright symbol on screen safely.',
    exampleExplanationHa: 'Wannan yana fitar da lafazun <p> da kuma alamar copyright a idon mai bincike.',
    exampleExplanationAr: 'يعرض الكود وسم <p> مطبوعاً بسلامة كلفظ صريح، بالإضافة لرمز حقوق الملكية الفكرية الكلاسيكي ©.',
    quizQuestions: [
      {
        id: 'q2-9-1',
        type: 'multiple-choice',
        prompt: 'Which HTML entity is used to print the Greater Than symbol ">" securely?',
        explanation: 'The abbreviation "&gt;" stands for Greater Than, whereas "&lt;" represents Less Than.',
        options: ['&lt;', '&gt;', '&amp;', '&greater;'],
        correctAnswer: '&gt;'
      },
      {
        id: 'q2-9-2',
        type: 'true-false',
        prompt: 'To draw consecutive blanks spaces on screen without lines collapse, copy/pasting `&nbsp;` multiple times inside the HTML is completely valid.',
        explanation: 'True! Each `&nbsp;` forces a non-collapsible blank space to render inline in the browser.',
        correctAnswer: true
      }
    ]
  },

  // --- LEVEL 3 ---
  {
    id: 'l3-1',
    level: 3,
    title: 'Hyperlinks & Navigation',
    titleHa: 'Mahaifa da Alkawura',
    titleAr: 'عناصر الروابط والتنقل',
    readTime: '8 min read',
    analogy: {
      object: 'Wormhole Portals 🌌',
      objectHa: 'Kofofin Tsallake Lokaci 🌌',
      objectAr: 'بوابات الثقب الدودية الافتراضية 🌌',
      analogyText: 'Hyperlinks are like wormholes in space. By stepping on a single link, you are instantly transported to a completely different location millions of miles away (or across other directory servers)!',
      analogyTextHa: 'Mahaifa (links) suna kama da babban tsarin bango wanda idan ka taba daya dake ciki, kofar zata bude maka kanta zuwa dakin da baka taba zuwa ba.',
      analogyTextAr: 'الروابط التشعبية تعمل كشاشات تواصل فضائية بملامح سداسية. بمجرد الضغط على الروابط، يتم نقلك بلمحة بصر إلى عالم رقمي مغاير!'
    },
    simpleExplanation: 'The web is built on connections! HTML uses the anchor element `<a>` to configure **Hyperlinks** that link webpages. \n\nTo link to another site, write the target address in the `href` attribute (Hypertext Reference). You can also configure whether the link opens in a separate tab using `target="_blank"`.',
    simpleExplanationHa: 'An gina dukkan intanet a kan mahaifa! HTML yana amfani da `<a>` don kafa **hyperlinks**. Dole a saka attributes na `href` don samar da inda za a tafi kai tsaye.',
    simpleExplanationAr: 'الشبكة العنكبوتية مبنية بشكل مباشر على الروابط! لإنشاء الرابط التشعبي الأساسي، نسق الحبل باستخدام وسم المرساة `<a>` متبوعاً بالوجهة المستهدفة عبر خاصية `href`.',
    keyConcepts: [
      {
        term: 'href',
        def: 'Hypertext Reference attribute stating destination URL target.',
        defHa: 'Adireshin gida inda link din zai kai ka idan ka danna shi.',
        defAr: 'مؤشر الرابط التشعبي ويحصر مسار وموقع الصفحة الهدف.'
      },
      {
        term: 'target="_blank"',
        def: 'Instructs the web browser to open the linked page in a brand new window or tag.',
        defHa: 'Yana umurtar browser da ta bude link din a cikin sabon shafin daban.',
        defAr: 'يرشد المتصفح لفتح الرابط المطلوب في لسان تبويب فارغ وجديد بصفة مستقلة.'
      }
    ],
    exampleCode: `<a href="https://ubaidutech.com" target="_blank">Visit Ubaidutech Website</a>`,
    exampleExplanation: 'The anchor tag wraps the clickable title text, providing structural web transfer portals.',
    exampleExplanationHa: 'Wannan yana ba da dama mai karatu ya danna "Visit Ubaidutech" don shiga dandalinmu a sabon tab.',
    exampleExplanationAr: 'يصنع الكود رابطاً تشعبياً حياً نشطاً يحلق بالمستخدم إلى بوابة موقع Ubaidutech في صفحة جديدة.',
    quizQuestions: [
      {
        id: 'q3-1-1',
        type: 'multiple-choice',
        prompt: 'What attribute is absolutely necessary inside the anchor tag to define its destination URL address?',
        explanation: 'The anchor tags must have "href" to resolve destination transfers.',
        options: ['src', 'href', 'link', 'target'],
        correctAnswer: 'href'
      },
      {
        id: 'q3-1-2',
        type: 'true-false',
        prompt: 'To open a link on a brand new browser tab, you should configure the attribute `target="_blank"`.',
        explanation: 'True. The "_blank" target specifies empty separate browser context pages.',
        correctAnswer: true
      }
    ]
  },

  // --- LEVEL 4 ---
  {
    id: 'l4-1',
    level: 4,
    title: 'Media & Embedding',
    titleHa: 'Hoto da Hotunan Bidiyo a Shafi',
    titleAr: 'الوسائط وعناصر الدمج الرقمية',
    readTime: '9 min read',
    analogy: {
      object: 'A Picture Frame and Television on Walls 📺',
      objectHa: 'Gidan Hoto da Talabijin dake bango 📺',
      objectAr: 'إطار الصور وشاشة التلفاز الدائرية 📺',
      analogyText: 'Adding multi-media is like cutting windows through solid brick walls to reveal physical pictures (`<img>`) or hanging an active television set broadcasting live dynamic sounds and video players!',
      analogyTextHa: 'Cusa hoto a shafi kamar sanya firam din hoto ne a bango, yayin da bidiyo kuma kamar ka kafa talabijin ne dake hango wasu shirye-shirye.',
      analogyTextAr: 'إدراج ملفات الميديا يعمل كنافذة ترفيهية على جدار الهيكل. الصورة `<img>` تلف الصورة الكلاسيكية بجاذبية، والفيديو `<video>` يحفر شاشة تلفيزيونية نشطة!'
    },
    simpleExplanation: 'Plain text is nice, but media makes pages engaging! HTML supports robust elements to stream resources: \n- `<img>` displays images. It relies on `src` for URL pathing and `alt` for fallback descriptions. Note: `<img>` is an empty, self-closing element! \n- `<audio>` embeds raw audio streams. \n- `<video>` streams movie displays with native controls.',
    simpleExplanationHa: 'Don siffanta shafinka domin kowa ya ji dadi, HTML yana samar da: `<img>` domin zayyana hoto mai nuna src, `<audio>` domin hada sauti na musamman, da kuma `<video>` don sanya bidiyo.',
    simpleExplanationAr: 'النصوص ممتازة، لكن الوسائط هي التي تطبع الحيوية في الويب. يدعم HTML دمج الموارد الحديثة: عنصر `<img>` للصور (وسم ذاتي الإغلاق)، و `<audio>` للملفات والمقاطع الصوتية، وعنصر `<video>` لعرض وبث لقطات الفيديو.',
    keyConcepts: [
      {
        term: 'src',
        def: 'Source URL specifying filename paths for loading images or audio.',
        defHa: 'Adireshin fito da hoto ko waka na asali don shigar dashi a shafi.',
        defAr: 'مسار الملف المصدر لتوريده وتشغيله في المتصفح.'
      },
      {
        term: 'controls',
        def: 'An indispensable attribute for audio or video containing native Play, Pause, and Volume bars.',
        defHa: 'Mahaifiyar tag dake nuna kulob-kulob din danna kide-kide kamar tsayawa, tashi, ko rage sauti.',
        defAr: 'ميزة تفاعلية توفر أزرار التشغيل، الإيقاف المؤقت، ومؤشر التحكم في الصوت تلقائياً.'
      }
    ],
    exampleCode: `<img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200" alt="Tech Workplace">

<video src="https://www.w3schools.com/html/mov_bbb.mp4" controls width="320">
  Your browser does not support the video tag.
</video>`,
    exampleExplanation: 'The image has no closing tag. The video container holds default fallback text context inside in case browser displays are outdated.',
    exampleExplanationHa: 'Wannan yana bayar da damar ganin hoton kwamfuta da kuma taba kallo na bidiyon Bunny mafi shahara.',
    exampleExplanationAr: 'يعرض الكود صورة فنية متبوعة بمشغل فيديو ذكي تفاعلي مدمج بضوابط تحكم وأبعاد ملائمة.',
    quizQuestions: [
      {
        id: 'q4-1-1',
        type: 'multiple-choice',
        prompt: 'Which HTML element represents an empty, self-closing tag used to display images?',
        explanation: '<img> does not have content and is an empty self-closing tag without any </img> counterparts.',
        options: ['<image>', '<picture>', '<img>', '<media>'],
        correctAnswer: '<img>'
      },
      {
        id: 'q4-1-2',
        type: 'true-false',
        prompt: 'Without adding the "controls" attribute to an HTML5 `<video>` element, the player typically will not present Play or Volume toggles to visitors.',
        explanation: 'True! The user needs "controls" parsed for browsers to show built-in layout widgets.',
        correctAnswer: true
      }
    ]
  }
];
