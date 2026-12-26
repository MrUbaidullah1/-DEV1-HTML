import { AppLanguage } from '../types';

export interface UITranslation {
  brandName: string;
  tagline: string;
  onboardingTitle: string;
  onboardingSubtitle: string;
  usernamePlaceholder: string;
  startLearning: string;
  homeTitle: string;
  learnTitle: string;
  playgroundTitle: string;
  achievementsTitle: string;
  profileTitle: string;
  xpText: string;
  lessonsText: string;
  quizzesText: string;
  avgScoreText: string;
  rankText: string;
  dailyTipTitle: string;
  runCodeBtn: string;
  leaderboardTitle: string;
  viewLeaderboard: string;
  lessonsCompleted: string;
  lessonCompletedBadge: string;
  startQuizBtn: string;
  allLessonsText: string;
  curriculumOverview: string;
  readingTimeText: string;
  analogyTitle: string;
  keyConceptsTitle: string;
  exampleTitle: string;
  questionCount: string;
  correctMessage: string;
  wrongMessage: string;
  finishLessonBtn: string;
  nextQuestionBtn: string;
  assetsBtn: string;
  resetBtn: string;
  runBtn: string;
  formatCodeBtn: string;
  copyCodeBtn: string;
  codeCopied: string;
  unlockedText: string;
  lockedText: string;
  availableAchievements: string;
  streakText: string;
  progressPercentage: string;
  savedInLocalStorage: string;
  languageLabel: string;
  themeLabel: string;
  resetProgressBtn: string;
  exportProgressBtn: string;
  importProgressBtn: string;
  dangerZone: string;
  resetConfirm: string;
  appearanceTitle: string;
  systemTheme: string;
  darkTheme: string;
  lightTheme: string;
  dailyReminderLabel: string;
  speechRateLabel: string;
  learningModeLabel: string;
  autoReadLabel: string;
  selectLanguageTitle: string;
  streakFireText: string;
  glossariesTab: string;
  lessonsTab: string;
  tryItTip: string;
}

export const TRANSLATIONS: Record<AppLanguage, UITranslation> = {
  en: {
    brandName: 'Dev1 HTML',
    tagline: 'Learn HTML Step by Step, Anytime, Anywhere.',
    onboardingTitle: 'Welcome to Dev1 HTML',
    onboardingSubtitle: 'Start your journey to becoming a web developer today. Enter a username to begin instantly.',
    usernamePlaceholder: 'Enter Your Username (e.g. Abdullah)',
    startLearning: 'Start Learning',
    homeTitle: 'Home',
    learnTitle: 'Learn',
    playgroundTitle: 'Playground',
    achievementsTitle: 'Achievements',
    profileTitle: 'Profile',
    xpText: 'Total XP',
    lessonsText: 'Lessons',
    quizzesText: 'Quizzes',
    avgScoreText: 'Avg Score',
    rankText: 'Current Rank',
    dailyTipTitle: 'Daily Tip',
    runCodeBtn: 'Run',
    leaderboardTitle: 'Hall of Fame',
    viewLeaderboard: 'View Rank',
    lessonsCompleted: 'Lessons Completed',
    lessonCompletedBadge: '✓ COMPLETED',
    startQuizBtn: 'Start Quiz',
    allLessonsText: 'All Level Lessons',
    curriculumOverview: 'Curriculum Roadmap',
    readingTimeText: 'read',
    analogyTitle: 'Real-Life Analogy',
    keyConceptsTitle: 'Key Definitions',
    exampleTitle: 'Interactive Example',
    questionCount: 'Question',
    correctMessage: 'HTML Master in the making!',
    wrongMessage: 'Keep practicing, you will get it next time!',
    finishLessonBtn: 'Finish Lesson',
    nextQuestionBtn: 'Next Question',
    assetsBtn: 'Assets',
    resetBtn: 'Reset',
    runBtn: 'Run',
    formatCodeBtn: 'Format Code',
    copyCodeBtn: 'Copy Code',
    codeCopied: 'Code copied to clipboard!',
    unlockedText: 'UNLOCKED',
    lockedText: 'LOCKED',
    availableAchievements: 'Achievements Earned',
    streakText: 'Learning Streak',
    progressPercentage: 'Progress',
    savedInLocalStorage: 'Saved in Local Storage',
    languageLabel: 'Language',
    themeLabel: 'Theme',
    resetProgressBtn: 'Reset Progress',
    exportProgressBtn: 'Export Progress',
    importProgressBtn: 'Import Progress',
    dangerZone: 'Danger Zone',
    resetConfirm: 'Are you sure you want to reset all your XP, lessons completed, and achievements? This cannot be undone.',
    appearanceTitle: 'APPEARANCE ELECTRONIC',
    systemTheme: 'System Default',
    darkTheme: 'Dark Mode',
    lightTheme: 'Light Mode',
    dailyReminderLabel: 'Daily Reminders',
    speechRateLabel: 'Speech Rate',
    learningModeLabel: 'Learning Mode',
    autoReadLabel: 'Auto-read Quizzes',
    selectLanguageTitle: 'Select Language',
    streakFireText: 'day streak',
    glossariesTab: 'Definitions Cards',
    lessonsTab: 'HTML Roadmap',
    tryItTip: 'Try editing the starter template below and hit run.'
  },
  ha: {
    brandName: 'Dev1 HTML',
    tagline: 'Koyi HTML Mataki-Mataki, Kowani Lokaci da Wuri.',
    onboardingTitle: 'Barka da Zuwa Dev1 HTML',
    onboardingSubtitle: 'Fara tafiyarku ta zama injiniyan yanar gizo yau. Shigar da sunan mai amfani don farawa nan take.',
    usernamePlaceholder: 'Shigar da sunanka na mai amfani (misali Abdullah)',
    startLearning: 'Fara Koyo',
    homeTitle: 'Gida',
    learnTitle: 'Koyo',
    playgroundTitle: 'Mayakin Code',
    achievementsTitle: 'Kofuna',
    profileTitle: 'Bayanai',
    xpText: 'Jimlar XP',
    lessonsText: 'Darussa',
    quizzesText: 'Jarabawa',
    avgScoreText: 'Maka Avg',
    rankText: 'Matsayi Mataki',
    dailyTipTitle: 'Shawarar Yau',
    runCodeBtn: 'Gudanar',
    leaderboardTitle: 'Bayanin Gwaraza',
    viewLeaderboard: 'Duba Matsayi',
    lessonsCompleted: 'Darussan da aka Gama',
    lessonCompletedBadge: '✓ AN GAMA',
    startQuizBtn: 'Fara Jarabawa',
    allLessonsText: 'Darussan Matakin',
    curriculumOverview: 'Taswirar Darussa',
    readingTimeText: 'na karantawa',
    analogyTitle: 'Kwatance a Rayuwa',
    keyConceptsTitle: 'Fassarar Kalmomi',
    exampleTitle: 'Misali mai Taba',
    questionCount: 'Tambaya',
    correctMessage: 'Kina kusa da zama gwani na kwarai!',
    wrongMessage: 'Kada ka damu, za ka samu a gaba!',
    finishLessonBtn: 'Gama Darasi',
    nextQuestionBtn: 'Tambaya ta Gaba',
    assetsBtn: 'Hotuna',
    resetBtn: 'Sake Tsara',
    runBtn: 'Gudanar',
    formatCodeBtn: 'Sake Gyara Code',
    copyCodeBtn: 'Kwafi Code',
    codeCopied: 'Kofin lambar yayi nasara!',
    unlockedText: 'AN BUDI',
    lockedText: 'A RUFE',
    availableAchievements: 'Lambobin Yabo',
    streakText: 'Kwanaki Kullum',
    progressPercentage: 'Gaba gudanar',
    savedInLocalStorage: 'An adana a wuyar waya',
    languageLabel: 'Harshe',
    themeLabel: 'Fasali',
    resetProgressBtn: 'Goge Duk progress',
    exportProgressBtn: 'Ajiye data waje',
    importProgressBtn: 'Dawo da data ciki',
    dangerZone: 'Yankin Hatsari',
    resetConfirm: 'Kana da tabbacin kana son goge XP dinka, darussan da ka gama, da lambobin yabo? Ba za a iya dawo da su ba.',
    appearanceTitle: 'BAYANAR FILI',
    systemTheme: 'Kamar na wuyar waya',
    darkTheme: 'Duhu',
    lightTheme: 'Fari',
    dailyReminderLabel: 'Tunatarwa Kullum',
    speechRateLabel: 'Saurin Karatu',
    learningModeLabel: 'Yanayin Koyo',
    autoReadLabel: 'Karata Tambaya ta atomatik',
    selectLanguageTitle: 'Zabi Harshe',
    streakFireText: 'Kwana jere',
    glossariesTab: 'Katin Karin Bayanai',
    lessonsTab: 'Taswirar HTML',
    tryItTip: 'Gwada sauya lambobin na mu tabbatattu sannan ka danna run.'
  },
  ar: {
    brandName: 'Dev1 HTML',
    tagline: 'تعلم الـ HTML خطوة بخطوة، في أي وقت وأي مكان.',
    onboardingTitle: 'مرحباً بك في Dev1 HTML',
    onboardingSubtitle: 'ابدأ رحلتك لتصبح مطور ويب اليوم. أدخل اسم مستخدم للبدء بشكل مباشر وفوري.',
    usernamePlaceholder: 'أدخل اسم المستخدم (مثال: عبدالله)',
    startLearning: 'ابدأ التعلم الآن',
    homeTitle: 'الرئيسية',
    learnTitle: 'الدروس',
    playgroundTitle: 'المحرر',
    achievementsTitle: 'الإنجازات',
    profileTitle: 'الملف',
    xpText: 'نقاط الخبرة XP',
    lessonsText: 'الدروس المنجزة',
    quizzesText: 'الاختبارات',
    avgScoreText: 'النسبة المتوسطة',
    rankText: 'المستوى الحالي',
    dailyTipTitle: 'نصيحة اليوم الإبداعية',
    runCodeBtn: 'تشغيل',
    leaderboardTitle: 'قاعة المشاهير',
    viewLeaderboard: 'لوحة الصدارة',
    lessonsCompleted: 'الدروس المكتملة',
    lessonCompletedBadge: '✓ مكتمل',
    startQuizBtn: 'ابدأ الاختبار',
    allLessonsText: 'قائمة دروس المستوى',
    curriculumOverview: 'خارطة طريق المنهج التعليمي',
    readingTimeText: 'دقائق قراءة',
    analogyTitle: 'المثال والتشابه من الواقع',
    keyConceptsTitle: 'التعريفات الأساسية والمصطلحات',
    exampleTitle: 'مثال تفاعلي حي',
    questionCount: 'السؤال',
    correctMessage: 'رائع جداً! خبير ويب تحت الإنشاء!',
    wrongMessage: 'حاول مرة أخرى وسوف تنجح في المرة القادمة!',
    finishLessonBtn: 'إنهاء وتصديق الدرس',
    nextQuestionBtn: 'السؤال التالي',
    assetsBtn: 'الموارد',
    resetBtn: 'تصفير المفرش',
    runBtn: 'تشغيل الكود',
    formatCodeBtn: 'تنسيق الكود الداخلي',
    copyCodeBtn: 'نسخ محتوى الكود',
    codeCopied: 'تم نسخ برمجية الكود للحافظة!',
    unlockedText: 'مفتوح',
    lockedText: 'مغلق',
    availableAchievements: 'الإنجازات التي حصدتها',
    streakText: 'الاستمرارية اليومية',
    progressPercentage: 'نسبة النجاح والتقدم',
    savedInLocalStorage: 'البيانات آمنة ومحفوظة بالمتصفح المحلي',
    languageLabel: 'اللغة الحالية',
    themeLabel: 'مظهر التطبيق',
    resetProgressBtn: 'تصفير وبدء المنهج من جديد',
    exportProgressBtn: 'تصدير البيانات بصيغة ملف خريطة',
    importProgressBtn: 'استيراد خريطة بيانات سابقة',
    dangerZone: 'منطقة العمليات الخطيرة',
    resetConfirm: 'هل أنت متأكد من تصفير وإلغاء جميع النقاط والدروس والجوائز الخاصة بك؟ لا يمكن التراجع عن هذه الخطوة.',
    appearanceTitle: 'تفاصيل المظهر والإعدادات',
    systemTheme: 'مظهر محايد للنظام',
    darkTheme: 'المظهر الداكن الغامق',
    lightTheme: 'المظهر الفاتح الناصع',
    dailyReminderLabel: 'التنبيهات والوعي اليومي',
    speechRateLabel: 'سرعة النطق الصوتي',
    learningModeLabel: 'النمط الصوتي البطيء',
    autoReadLabel: 'قراءة الأسئلة آلياً',
    selectLanguageTitle: 'اختر اللغة وتفضيل النص',
    streakFireText: 'أيام تتابع الكفاح',
    glossariesTab: 'بطاقات المفردات',
    lessonsTab: 'خارطة طريق HTML',
    tryItTip: 'جرب التعديل على الكود الأولي في نافذة المفرش ثم اضغط مفتاح التشغيل.'
  }
};
