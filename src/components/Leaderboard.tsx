import { motion } from 'motion/react';
import { Trophy, Search, X, Award, Flame, Medal, Sparkles } from 'lucide-react';
import { AppLanguage, UserProgress } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface LeaderboardProps {
  progress: UserProgress;
  onClose: () => void;
}

export default function Leaderboard({ progress, onClose }: LeaderboardProps) {
  const { username, xp, unlockedAchievements, avatar, language } = progress;
  const t = TRANSLATIONS[language];

  // Robust, realistic list of simulated developers and learning rivals
  const simulatedRivals = [
    { name: 'Fatima Zarah', xp: 720, achievements: 6, avatar: '👩‍💻', rankTitle: 'HTML Master 💎', isPro: true },
    { name: 'Abdullah Omar', xp: 550, achievements: 5, avatar: '👨‍💻', rankTitle: 'Link Navigator 🥇', isPro: true },
    { name: 'Halima Ibrahim', xp: 480, achievements: 5, avatar: '👩‍🚀', rankTitle: 'Link Navigator 🥇', isPro: false },
    { name: 'John Doe', xp: 380, achievements: 4, avatar: '👾', rankTitle: 'Text Builder 🥈', isPro: false },
    { name: username || 'Guest', xp: xp, achievements: unlockedAchievements.length, avatar: avatar, isUser: true, rankTitle: xp >= 600 ? 'HTML Master 💎' : xp >= 350 ? 'Link Navigator 🥇' : xp >= 150 ? 'Text Builder 🥈' : 'HTML Novice 🥉', isPro: false },
    { name: 'Ahmad Al-Hausawi', xp: 190, achievements: 2, avatar: '🦁', rankTitle: 'Text Builder 🥈', isPro: false },
    { name: 'Yusuf Bello', xp: 140, achievements: 1, avatar: '🐧', rankTitle: 'HTML Novice 🥉', isPro: false },
    { name: 'Aisha Lawal', xp: 90, achievements: 1, avatar: '🦊', rankTitle: 'HTML Novice 🥉', isPro: false },
    { name: 'Suleiman Isa', xp: 50, achievements: 0, avatar: '🦄', rankTitle: 'HTML Novice 🥉', isPro: false },
    { name: 'Mustapha Tech', xp: 30, achievements: 0, avatar: '🤖', rankTitle: 'HTML Novice 🥉', isPro: false }
  ];

  // Sort by XP
  const sorted = [...simulatedRivals].sort((a, b) => b.xp - a.xp);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#010203]/98 backdrop-blur-xl p-4 sm:p-6"
    >
      <div className="max-w-md mx-auto space-y-6 pt-6 pb-20">
        {/* Navigation bar Header */}
        <div className="flex justify-between items-center bg-[#07111a] border border-white/10 p-4 rounded-2xl">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-6 h-6 text-yellow-500 fill-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
            <h2 className="text-lg font-black text-white tracking-tight">{t.leaderboardTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Podium Top 3 Representation */}
        <div className="flex gap-3 justify-center items-end pt-4 pb-2">
          {/* Rank 2 */}
          {sorted[1] && (
            <div className="flex flex-col items-center flex-1">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-slate-300/10 border-2 border-slate-300 flex items-center justify-center text-3xl shadow-lg relative">
                  {sorted[1].avatar}
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-slate-300 text-black font-mono text-[10px] font-black rounded-full flex items-center justify-center border border-[#010203]">2</span>
                </div>
              </div>
              <div className="text-center mt-2 w-full px-1">
                <div className="text-xs font-bold text-white truncate">{sorted[1].name}</div>
                <div className="text-[10px] font-bold font-mono text-slate-300 mt-0.5">{sorted[1].xp} XP</div>
              </div>
            </div>
          )}

          {/* Rank 1 */}
          {sorted[0] && (
            <div className="flex flex-col items-center flex-1 -translate-y-3">
              <div className="relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-orange-400 font-bold select-none animate-bounce">
                  👑
                </div>
                <div className="w-20 h-20 rounded-full bg-yellow-500/10 border-2 border-yellow-500 flex items-center justify-center text-4xl shadow-[0_0_20px_rgba(234,179,8,0.3)] relative">
                  {sorted[0].avatar}
                  <span className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-400 text-black font-mono text-xs font-black rounded-full flex items-center justify-center border border-[#010203]">1</span>
                </div>
              </div>
              <div className="text-center mt-2 w-full px-1">
                <div className="text-sm font-black text-yellow-400 truncate flex items-center justify-center gap-1">
                  {sorted[0].name}
                  <Sparkles className="w-3.5 h-3.5 fill-yellow-400/20 text-yellow-400" />
                </div>
                <div className="text-xs font-black font-mono text-white mt-0.5">{sorted[0].xp} XP</div>
              </div>
            </div>
          )}

          {/* Rank 3 */}
          {sorted[2] && (
            <div className="flex flex-col items-center flex-1">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-amber-600/10 border-2 border-amber-600 flex items-center justify-center text-3xl shadow-lg relative">
                  {sorted[2].avatar}
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-amber-600 text-white font-mono text-[10px] font-black rounded-full flex items-center justify-center border border-[#010203]">3</span>
                </div>
              </div>
              <div className="text-center mt-2 w-full px-1">
                <div className="text-xs font-bold text-white truncate">{sorted[2].name}</div>
                <div className="text-[10px] font-bold font-mono text-amber-500 mt-0.5">{sorted[2].xp} XP</div>
              </div>
            </div>
          )}
        </div>

        {/* Complete Leaderboard stand scroll list */}
        <div className="bg-[#07111a]/60 backdrop-blur-md border border-white/10 rounded-2xl p-3 space-y-1.5 shadow-xl">
          {sorted.map((competitor, idx) => {
            const isUser = competitor.isUser;
            const rankPos = idx + 1;

            return (
              <motion.div
                key={rankPos}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`flex justify-between items-center p-3 rounded-xl border transition-all ${
                  isUser
                    ? 'bg-gradient-to-r from-[#00BFFF]/20 to-[#38BDF8]/10 border-[#38BDF8]/50 shadow-[0_0_15px_rgba(56,189,248,0.15)] scale-[1.01]'
                    : 'bg-[#010203]/40 border-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Rank bullet index badge */}
                  <span
                    className={`text-xs font-black font-mono w-6 text-center ${
                      rankPos === 1
                        ? 'text-yellow-400 text-sm'
                        : rankPos === 2
                        ? 'text-slate-300'
                        : rankPos === 3
                        ? 'text-amber-500'
                        : 'text-[#94A3B8]'
                    }`}
                  >
                    #{rankPos}
                  </span>

                  {/* Competitor Avatar badge */}
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl shadow-inner select-none">
                    {competitor.avatar}
                  </div>

                  <div>
                    <h3
                      className={`text-sm ${
                        isUser ? 'font-black text-white' : 'font-medium text-slate-200'
                      }`}
                    >
                      {competitor.name} {isUser ? `(${language === 'ha' ? 'Kai' : language === 'ar' ? 'أنت' : 'You'})` : ''}
                    </h3>
                    <p className="text-[10px] text-[#94A3B8] font-mono leading-none mt-1">
                      {competitor.rankTitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Achievement medal icons */}
                  <div className="hidden sm:flex items-center gap-1 px-2 py-0.5 bg-white/5 rounded border border-white/5 text-[9px] text-[#94A3B8] font-mono">
                    <Medal className="w-3 h-3 text-sky-400" />
                    <span>{competitor.achievements} {language === 'ha' ? 'Kofuna' : language === 'ar' ? 'وسام' : 'Badges'}</span>
                  </div>

                  {/* XP Total stats numbers */}
                  <div className="text-right font-mono min-w-[60px]">
                    <div className="text-xs font-bold text-white leading-none">{competitor.xp}</div>
                    <div className="text-[9px] text-[#94A3B8] uppercase font-bold tracking-wider mt-0.5">XP</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
