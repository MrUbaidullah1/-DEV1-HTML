import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, Brain, Flame, Play, Trophy, UserCheck, Star, Sparkles } from 'lucide-react';
import { AppLanguage, UserProgress } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LESSONS } from '../data/lessons';
import { DAILY_TIPS } from '../data/tips';
import BrandLogo from './BrandLogo';

interface DashboardProps {
  progress: UserProgress;
  onRunCodeFromTip: (code: string) => void;
  onOpenLeaderboard: () => void;
  onChangeUsername: (name: string) => void;
}

export default function Dashboard({
  progress,
  onRunCodeFromTip,
  onOpenLeaderboard,
  onChangeUsername
}: DashboardProps) {
  const { username, xp, completedLessons, quizzesTaken, quizScores, streak, language, avatar } = progress;
  const t = TRANSLATIONS[language];

  // Daily Tip state (cycles based on day or manually for interactive play)
  const [tipIndex, setTipIndex] = useState(0);
  const currentTip = DAILY_TIPS[tipIndex];

  useEffect(() => {
    // Select tip of the day based on current date index
    const dateNum = new Date().getDate();
    setTipIndex(dateNum % DAILY_TIPS.length);
  }, []);

  // Calculate Rank Titles bilingually
  const getRankInfo = (userXp: number, lang: AppLanguage) => {
    if (userXp < 150) {
      return {
        title: lang === 'ha' ? 'Matsayi: Mataki na 1 (Novice)' : lang === 'ar' ? 'الرتبة: مبتدئ HTML' : 'Level 1: HTML Novice',
        desc: lang === 'ha' ? 'Sabuwar Tukunyar Koyo' : lang === 'ar' ? 'في بداية طريق البرمجة' : 'Starting the coding journey',
        color: 'from-amber-400 to-yellow-500',
        shield: '🥉'
      };
    } else if (userXp < 350) {
      return {
        title: lang === 'ha' ? 'Matsayi: Mataki na 2 (Builder)' : lang === 'ar' ? 'الرتبة: بنّاء الأكواد' : 'Level 2: Text Builder',
        desc: lang === 'ha' ? 'Ke koya tsara kofofin rubutu' : lang === 'ar' ? 'محترف صياغة النصوص والقوائم' : 'Mastering markup patterns',
        color: 'from-slate-300 to-slate-100',
        shield: '🥈'
      };
    } else if (userXp < 600) {
      return {
        title: lang === 'ha' ? 'Matsayi: Mataki na 3 (Pilot)' : lang === 'ar' ? 'الرتبة: قبطان الروابط' : 'Level 3: Link Navigator',
        desc: lang === 'ha' ? 'Zanin mahaifa da tsari' : lang === 'ar' ? 'خبير الروابط والخرائط والمهام' : 'Guiding connections flawlessly',
        color: 'from-sky-450 to-blue-400',
        shield: '🥇'
      };
    } else {
      return {
        title: lang === 'ha' ? 'Matsayi: Mataki na 4 (Master)' : lang === 'ar' ? 'الرتبة: خبير الويب العالي' : 'Level 4: HTML Master',
        desc: lang === 'ha' ? 'Injin kera shafukan intanet' : lang === 'ar' ? 'مطور ويب متمكن ومستعد للمزيد' : 'Fully skilled web structure architect',
        color: 'from-[#00BFFF] to-[#38BDF8]',
        shield: '💎'
      };
    }
  };

  const rankInfo = getRankInfo(xp, language);

  // Calculate Average score
  const scoreKeys = Object.keys(quizScores);
  const avgScore = scoreKeys.length > 0
    ? Math.round(scoreKeys.reduce((acc, key) => acc + quizScores[key], 0) / scoreKeys.length)
    : 0;

  // Level Progression Bar computation
  const levelLimits = [150, 350, 600, 1000];
  const getCurrentLevelProgress = () => {
    let prevLimit = 0;
    for (let limit of levelLimits) {
      if (xp < limit) {
        const totalGap = limit - prevLimit;
        const currentProgress = xp - prevLimit;
        return Math.min(100, Math.max(0, Math.round((currentProgress / totalGap) * 100)));
      }
      prevLimit = limit;
    }
    return 100; // Maxed out
  };

  const levelProgressPercent = getCurrentLevelProgress();

  // Next level computation
  const getNextLevelXpGoal = () => {
    for (let limit of levelLimits) {
      if (xp < limit) return limit;
    }
    return xp; // Maxed
  };

  const nextGoal = getNextLevelXpGoal();

  // Simulated Leaderboard Sample Data containing user + simulated peers to allow moving up
  const simulatedLeaderboard = [
    { name: 'Fatima Zarah', xp: 720, achievements: 6, avatar: '👩‍💻', badge: '💎' },
    { name: 'Abdullah Omar', xp: 550, achievements: 5, avatar: '👨‍💻', badge: '🥇' },
    { name: 'John Doe', xp: 380, achievements: 4, avatar: '👾', badge: '🥈' },
    { name: username || 'Guest', xp: xp, achievements: progress.unlockedAchievements.length, avatar: avatar, isUser: true, badge: rankInfo.shield },
    { name: 'Ahmad Al-Hausawi', xp: 190, achievements: 2, avatar: '🦁', badge: '🥉' },
    { name: 'Aisha Lawal', xp: 90, achievements: 1, avatar: '🦊', badge: '🥉' }
  ];

  // Sort leaderboard desc
  const sortedLeaderboard = [...simulatedLeaderboard].sort((a, b) => b.xp - a.xp);
  const userRankPosition = sortedLeaderboard.findIndex(p => p.isUser) + 1;

  return (
    <div className="space-y-6 pb-24">
      {/* Centered Brand Emblem & Heading banner */}
      <div className="text-center py-5 select-none space-y-3 bg-[#07111a]/30 border border-white/5 rounded-3xl p-6 relative overflow-hidden shadow-xl">
        {/* Subtle background glow element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-sky-500/5 rounded-full blur-[60px] pointer-events-none" />
        
        <BrandLogo size="lg" className="shadow-lg hover:scale-105 transition-all duration-300 relative z-10" />
        <div className="space-y-1 relative z-10">
          <h2 className="text-xl font-black text-white tracking-widest uppercase">
            {t.brandName}
          </h2>
          <p className="text-[9px] text-sky-400 font-bold font-mono tracking-widest leading-none">
            UBAIDUTECH • LEARN HTML
          </p>
        </div>
      </div>

      {/* Upper header section */}
      <div className="flex justify-between items-center bg-[#07111a]/60 backdrop-blur-md border border-white/5 p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/20 flex items-center justify-center text-2xl shadow-inner select-none">
            {avatar}
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              {username || 'Guest'}
              <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono">
                {rankInfo.shield}
              </span>
            </h1>
            <p className="text-xs text-[#94A3B8] font-mono leading-none mt-1">
              Dev1 HTML • Ubaidutech
            </p>
          </div>
        </div>

        {/* Streak Counter display */}
        <div className="flex items-center gap-2 bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(249,115,22,0.1)]">
          <Flame className="w-5 h-5 text-orange-400 fill-orange-500 animate-pulse" />
          <div className="text-right">
            <div className="text-xs sm:text-sm font-bold text-orange-400 leading-none">{streak}</div>
            <div className="text-[9px] text-amber-500 font-medium leading-none mt-0.5 uppercase tracking-wider">{t.streakFireText}</div>
          </div>
        </div>
      </div>

      {/* User Progress Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-br from-[#07111a]/95 to-[#010203]/95 border border-white/10 rounded-2xl p-6 shadow-2xl shadow-black/80 group"
      >
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
          <Sparkles className="w-32 h-32 text-[#38BDF8]" />
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-6 relative z-10">
          <div className="space-y-4 flex-1">
            <div>
              <span className="text-[10px] tracking-widest uppercase text-[#38BDF8] font-mono font-bold bg-sky-500/10 px-2 py-1 rounded">
                {t.rankText}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-2 flex items-center gap-2">
                <span className={`bg-gradient-to-r ${rankInfo.color} bg-clip-text text-transparent`}>
                  {rankInfo.title}
                </span>
              </h2>
              <p className="text-sm text-[#94A3B8] mt-1 italic">{rankInfo.desc}</p>
            </div>

            {/* Glowing progress slider bar */}
            <div>
              <div className="flex justify-between text-xs text-[#94A3B8] mb-1.5 font-mono">
                <span>{xp} XP</span>
                <span>{nextGoal} XP Goal</span>
              </div>
              <div className="w-full bg-slate-955/60 border border-white/5 h-3 rounded-full overflow-hidden">
                <div
                  className={`bg-gradient-to-r ${rankInfo.color} h-full rounded-full transition-all duration-1000 shadow-[0_0_12px_#38BDF8]`}
                  style={{ width: `${levelProgressPercent}%` }}
                />
              </div>
              <div className="text-[10px] text-right text-[#38BDF8] mt-1.5 font-mono">
                {levelProgressPercent}% completed toward next level
              </div>
            </div>
          </div>

          {/* Quick Stats Metrics Column */}
          <div className="flex flex-col pb-1 md:border-l md:border-white/10 md:pl-6 justify-center gap-3">
            <div className="grid grid-cols-3 gap-4 min-w-[240px]">
              <div className="bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-3 text-center">
                <BookOpen className="w-5 h-5 mx-auto text-[#38BDF8] mb-1" />
                <div className="text-lg font-bold text-white font-mono">{completedLessons.length}</div>
                <div className="text-[9px] text-[#94A3B8] uppercase font-bold tracking-wider">{t.lessonsText}</div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-3 text-center">
                <Brain className="w-5 h-5 mx-auto text-purple-400 mb-1" />
                <div className="text-lg font-bold text-white font-mono">{quizzesTaken}</div>
                <div className="text-[9px] text-[#94A3B8] uppercase font-bold tracking-wider">{t.quizzesText}</div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-3 text-center">
                <Star className="w-5 h-5 mx-auto text-emerald-400 mb-1" />
                <div className="text-lg font-bold text-white font-mono">{avgScore}%</div>
                <div className="text-[9px] text-[#94A3B8] uppercase font-bold tracking-wider">{t.avgScoreText}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Daily Tip card */}
      <div className="bg-[#07111a]/80 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-xl relative overflow-hidden">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#38BDF8]" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-mono">
              {t.dailyTipTitle}: <span className="text-[#38BDF8]">{language === 'ha' ? currentTip.titleHa : language === 'ar' ? currentTip.titleAr : currentTip.title}</span>
            </h3>
          </div>
          <button
            onClick={() => {
              // Cycle tips for testing or exploration
              setTipIndex((prev) => (prev + 1) % DAILY_TIPS.length);
            }}
            className="text-[10px] uppercase font-bold text-[#38BDF8] hover:text-[#00BFFF] bg-[#38BDF8]/10 px-2 py-1 rounded border border-[#38BDF8]/20 transition-all select-none cursor-pointer"
          >
            Next Tip ➔
          </button>
        </div>

        <p className="text-sm text-slate-300 mb-4 font-normal">
          {language === 'ha' ? currentTip.descriptionHa : language === 'ar' ? currentTip.descriptionAr : currentTip.description}
        </p>

        {/* Small embedded Code Editor Display Box */}
        <div className="bg-[#010203] border border-white/5 rounded-xl p-4 overflow-hidden shadow-inner font-mono text-xs relative max-h-[160px] cursor-text">
          <div className="absolute top-2 right-2 flex items-center gap-1 z-10">
            <button
              onClick={() => onRunCodeFromTip(currentTip.code)}
              className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-[#00BFFF] to-[#38BDF8] hover:from-[#38BDF8] hover:to-[#00BFFF] text-white text-[10px] font-black uppercase rounded-lg shadow-md hover:shadow-[#38BDF8]/20 transition-all duration-300 select-none cursor-pointer group"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{t.runCodeBtn}</span>
            </button>
          </div>
          <pre className="text-slate-200 overflow-x-auto select-all max-h-[140px] leading-relaxed select-text font-medium style-scrollbar">
            <code>{currentTip.code}</code>
          </pre>
        </div>
      </div>

      {/* Leaderboard Hub Row Preview */}
      <div
        onClick={onOpenLeaderboard}
        className="bg-gradient-to-r from-yellow-500/10 to-[#07111a]/40 hover:from-yellow-400/15 border border-white/10 hover:border-yellow-500/30 rounded-2xl p-4 flex justify-between items-center transition-all duration-300 cursor-pointer group shadow-xl"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center text-2xl group-hover:scale-105 transition-all shadow-inner">
            🏆
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-100 flex items-center gap-2">
              {t.leaderboardTitle}
              <span className="text-[10px] bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 px-1.5 rounded-full font-mono">
                Rank #{userRankPosition}
              </span>
            </h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Compare your score with global Dev1 HTML learners.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#38BDF8] font-mono group-hover:translate-x-1 transition-transform select-none">
          <span>{t.viewLeaderboard}</span>
          <span>➔</span>
        </div>
      </div>

      {/* Simulated Quick Dashboard Table showing user position in real-time */}
      <div className="bg-[#07111a]/40 border border-white/5 rounded-2xl p-4 space-y-2 mt-4">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono mb-2">Live Standings</h4>
        <div className="space-y-1.5">
          {sortedLeaderboard.slice(0, 3).map((player, idx) => (
            <div
              key={idx}
              className={`flex justify-between items-center px-3 py-2 rounded-xl border border-transparent ${
                player.isUser
                  ? 'bg-[#38BDF8]/15 border-[#38BDF8]/30 shadow-[0_0_12px_rgba(56,189,248,0.1)]'
                  : 'bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-bold font-mono text-[#94A3B8] w-4">{idx + 1}</span>
                <span className="text-base select-none">{player.avatar}</span>
                <span className={`text-xs ml-0.5 font-bold ${player.isUser ? 'text-white font-black' : 'text-slate-200'}`}>
                  {player.name} {player.isUser ? '(You)' : ''}
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold">
                <span className="text-slate-300">{player.xp} XP</span>
                <span className="text-base select-none">{player.badge}</span>
              </div>
            </div>
          ))}
          {userRankPosition > 3 && (
            <>
              <div className="text-center text-slate-600 text-[10px] leading-none py-0.5">• • •</div>
              <div className="flex justify-between items-center px-3 py-2 rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/30 shadow-[0_0_12px_rgba(56,189,248,0.1)]">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold font-mono text-[#38BDF8] w-4">{userRankPosition}</span>
                  <span className="text-base select-none">{avatar}</span>
                  <span className="text-xs ml-0.5 font-black text-white">
                    {username || 'Guest'} (You)
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs font-bold">
                  <span className="text-[#38BDF8]">{xp} XP</span>
                  <span className="text-base select-none">{rankInfo.shield}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
