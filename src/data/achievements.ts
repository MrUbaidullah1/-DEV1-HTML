import { Achievement } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_step',
    title: '🏅 First Step',
    titleHa: '🏅 Mataki na Farko',
    titleAr: '🏅 الخطوة الأولى',
    desc: 'Unlock this by completing your very first HTML lesson and its quiz!',
    descHa: 'Samu wannan ta hanyar gama darasin HTML dinka na farko da jaraba war sa!',
    descAr: 'افتح هذا الإنجاز بإتمامك لأول درس اختبار في مسارك التعليمي بنجاح!',
    icon: '🏅',
    xpReward: 50
  },
  {
    id: 'perfect_score',
    title: '⭐ Perfect Score',
    titleHa: '⭐ Cikakken Maki',
    titleAr: '⭐ العلامة الكاملة',
    desc: 'Unlocks when you answer all questions in a single lesson quiz correctly!',
    descHa: 'Yana bude kansa idan ka amsa dukkan tambayoyin darasi daya cikin dacewa!',
    descAr: 'يفتح عند حصولك على نسبة ١٠٠٪ وإجابة جميع الأسئلة دون خطأ في اختبار واحد!',
    icon: '⭐',
    xpReward: 100
  },
  {
    id: 'match_maker',
    title: '🔗 Match Maker',
    titleHa: '🔗 Mai Hada Jere',
    titleAr: '🔗 صانع التطابقات الزوجية',
    desc: 'Successfully solve a "Match Items" question correctly!',
    descHa: 'Hada darussan da suka dace da juna a tambayar fasalin jere!',
    descAr: 'قم بتوصيل وتطابق الكلمات ومفاهيمها الفنية بشكل سليم في سؤال التوصيل!',
    icon: '🔗',
    xpReward: 40
  },
  {
    id: 'fill_in_master',
    title: '📝 Fill-in Master',
    titleHa: '📝 Jagaban Cike Gurbi',
    titleAr: '📝 سيد الفراغات البرمجية',
    desc: 'Accurately solve a Fill-in-the-Blank grammar quiz question!',
    descHa: 'Cika gurbin da aka bayar acikin tambayar cike-gurbi cikin dacewa!',
    descAr: 'تمكن من كتابة الكلمة البرمجية المفقودة وحل سؤال ملء الفراغ بنجاح!',
    icon: '📝',
    xpReward: 50
  },
  {
    id: 'sentence_builder',
    title: '🛠️ Sentence Builder',
    titleHa: '🛠️ Maginin Jimloli',
    titleAr: '🛠️ بنّاء وسوم الغلاف',
    desc: 'Complete an advanced syntax completion question without hints!',
    descHa: 'Gama hada tambayar tsarin code mai rikitarwa baki daya!',
    descAr: 'نجحت في صياغة وإكمال وسم HTML معقد في أسئلتنا دون مساعدة!',
    icon: '🛠️',
    xpReward: 60
  },
  {
    id: 'quiz_master',
    title: '🎲 Quiz Master',
    titleHa: '🎲 Jagaban Jarabawa',
    titleAr: '🎲 بطل المسابقات',
    desc: 'Complete a total of 5 separate interactive lesson quizzes!',
    descHa: 'Gama darussan jarabawa guda 5 daban-daban a cikin manhajar!',
    descAr: 'تمكن من اجتياز وإكمال ٥ اختبارات تفاعلية ممتازة في قائمة الدروس!',
    icon: '🎲',
    xpReward: 150
  }
];
