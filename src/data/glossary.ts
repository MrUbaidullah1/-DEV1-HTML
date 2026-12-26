import { GlossaryItem } from '../types';

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'HyperText',
    pronunciation: '/ˈhaɪ.pə.tekst/',
    definition: 'Text displayed on a computer screen that contains active digital connections (hyperlinks) to other documents or resources, enabling instant non-linear navigation.',
    definitionHa: 'Rubutu a kan allo dake dauke da mahaifa (links) masu kaiwa zuwa wani shafin yanar gizo na daban nan take idan an danna shi.',
    definitionAr: 'النص المعروض على شاشة المتصفح والذي يحتوي على روابط نشطة تنقلك تلقائياً إلى مستندات أو مواقع رقمية أخرى عند الضغط عليها.',
    example: '<a href="page.html">Click Here</a>'
  },
  {
    term: 'Markup',
    pronunciation: '/ˈmɑːk.ʌp/',
    definition: 'Special syntax instructions mixed inside ordinary text written to describe the physical document structure, visual presentation, or structural relationships of elements.',
    definitionHa: 'Alamomi na musamman da ake sakawa a cikin rubutu na yau da kullum domin sanar da browser yadda za ta jera ko kawa rubutun.',
    definitionAr: 'مجموعة من التسميات والرموز الهيكلية التي تدمج مع النصوص العادية لتوجيه المتصفح في طريقة رسم الفقرات والمقاطع بدقة.',
    example: '<h1>Heading</h1>'
  },
  {
    term: 'Tags',
    pronunciation: '/tæɡz/',
    definition: 'The fundamental building characters of HTML enclosed in angle brackets, signaling either the start (`<p>`) or stop (`</p>`) of a structured markup instruction.',
    definitionHa: 'Alamomin ginin HTML dake cikin kusurwoyi, wadanda ke jaddada budewar wani sashe (<p>) da kuma rufe shi (</p>).',
    definitionAr: 'العلامات الإلكترونية الأساسية المحاطة بقوسين زاويين لتحديد بداية العنصر التشغيلي ومثاله `<p>` ونهايته ومثاله `</p>`.',
    example: '<div> ... </div>'
  },
  {
    term: 'Elements',
    pronunciation: '/ˈel.ɪ.mənts/',
    definition: 'The complete digital block composed of the opening tag, any embedded information, down to the final designated closing tag (or a self-closing element).',
    definitionHa: 'Cikakken tubalin rubutu wanda ya kunshi alamtar farawa (start tag), sako dake ciki, zuwa alamar rufewa (end tag).',
    definitionAr: 'اللبنة الكاملة المتكاملة المكونة من وسم البداية والمحتوى الداخلي وحتى وسم النهاية المخصص للإغلاق.',
    example: '<strong>Strong Text</strong>'
  },
  {
    term: 'Attributes',
    pronunciation: '/ˈæt.rɪ.bjuːts/',
    definition: 'Secret extra configuration properties added strictly inside start tags that supply identity, size, paths, destinations, or customization modifiers to elements.',
    definitionHa: 'Karin canje-canje na musamman da ake sanyawa a cikin tags na farko domin canza yadda element dinka zai hadu ko siffantu.',
    definitionAr: 'الخصائص الإضافية الملحقة حصرياً بوسم البداية لتفصيل معالم فريدة مثل عنوان الملف، مسار المورد، العرض أو الهوية.',
    example: 'src="image.png"'
  },
  {
    term: 'Semantic HTML',
    pronunciation: '/sɪˈmæn.tɪk/',
    definition: 'Writing HTML code using meaningful components that clearly explain their roles to browser devices, search engine bots, and digital accessibility readers (e.g., using <nav> instead of <div>).',
    definitionHa: 'Amfani da kebantattun tags masu ma\'ana a ginin shafin yanar gizo wadanda ke fada wa binciken Google aikin kowane fili (misali <nav> duk da <div>).',
    definitionAr: 'كتابة شفرة الويب باستخدام وسوم دلالية واضحة تشرح وظيفتها لمحركات البحث وقارئات المكفوفين بشكل صريح، كاستخدام <header> لتحديد الرأس.',
    example: '<article> ... </article>'
  },
  {
    term: 'Browser',
    pronunciation: '/ˈbraʊ.zə/',
    definition: 'A highly sophisticated software program designed to fetch digital documents off remote servers, read and parse HTML code, and render beautifully formatted outputs on screens.',
    definitionHa: 'Wata babban manhaja (kamar Chrome ko Safari) da aka gina don ta karanto lambobin darasin HTML takardun sannan ta fito da su a siffance.',
    definitionAr: 'برنامج حاسوبي متطور (مثل جوجل كروم أو فيرفوكس) مصمم للاتصال بالخوادم البعيدة وتفسير أكواد HTML بشكل رسومي تفاعلي متناسق.',
    example: 'Google Chrome, Apple Safari'
  },
  {
    term: 'Website',
    pronunciation: '/ˈweb.saɪt/',
    definition: 'A designated web partition hosting a collection of inter-connected web documents, images, and tools, collectively resolved under a single overarching web domain address.',
    definitionHa: 'Gidajen yanar gizo na musamman dake dauke da jerin tarin shafukan HTML daban-daban wadanda ke haduwa karkashin sunan babban kofa guda guda.',
    definitionAr: 'حيز مركزي على الإنترنت يضم باقة من صفحات الويب المترابطة والوسائط والخدمات التي تجتمع وتدار تحت نطاق جغرافي واحد.',
    example: 'https://ubaidutech.com'
  },
  {
    term: 'Webpage',
    pronunciation: '/ˈweb.peɪdʒ/',
    definition: 'An individual structured document designed for browser consumption, typically written as an HTML file, representing a single specific layout page of a website.',
    definitionHa: 'Cikakken takarda guda daya kacal dake da kansa a intanet, wanda kake shiga don karanta sako, wanda aka gina shi da HTML.',
    definitionAr: 'مستند إلكتروني فردي مبني بلغة HTML مخصص للعرض الرسومي على المتصفحات يمثل صفحة واحدة من صفحات الموقع الإلكتروني.',
    example: 'index.html'
  }
];
