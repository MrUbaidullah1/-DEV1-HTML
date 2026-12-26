import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Trophy, User, Sparkles, Check, Flame, Star, BookOpen, Code, LogOut } from 'lucide-react';
import { UserProgress, AppLanguage, Lesson } from './types';
import { TRANSLATIONS } from './data/translations';
import { ACHIEVEMENTS } from './data/achievements';
import { DAILY_TIPS } from './data/tips';

// Components imports
import Onboarding from './components/Onboarding';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Curriculum from './components/Curriculum';
import Playground from './components/Playground';
import Sandbox from './components/Sandbox';
import ProfileSettings from './components/ProfileSettings';
import Leaderboard from './components/Leaderboard';
import Quiz from './components/Quiz';

const LOCAL_STORAGE_KEY = 'dev1_html_user_progress';
const PLAYGROUND_SAVE_KEY = 'dev1_html_playground_code';

const DEFAULT_STARTER_CODE = `<!DOCTYPE html>
<html>
<head>
<title>My First Page</title>
</head>
<body>
<h1>Hello World</h1>
<p>Welcome to Dev1 HTML.</p>
</body>
</html>`;

const getDefaultProgress = (): UserProgress => ({
  username: '',
  xp: 0,
  completedLessons: [],
  quizzesTaken: 0,
  quizScores: {},
  streak: 1,
  lastActiveDate: '',
  playgroundCode: '',
  language: 'en',
  theme: 'dark',
  avatar: '👨‍💻',
  unlockedAchievements: [],
  accentColor: 'sky',
  dailyReminders: true,
  speechRate: '1.0x',
  learningMode: false,
  autoReadQuizzes: true
});

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(getDefaultProgress);
  const [playgroundCode, setPlaygroundCode] = useState(DEFAULT_STARTER_CODE);

  // Layout navigation configuration
  const [activeTab, setActiveTabTab] = useState<'home' | 'learn' | 'playground' | 'achievements' | 'profile'>('home');
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);

  // Custom SPA route emulation mapping (base-path safe for GitHub Pages)
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

  const getRouteFromLocation = (): '/' | '/playground' | '/sandbox' => {
    const rawPath = window.location.pathname;
    const p = basePath && rawPath.startsWith(basePath)
      ? rawPath.slice(basePath.length) || '/'
      : rawPath;
    const h = window.location.hash;
    if (p === '/sandbox' || p === '/sandbox/' || h === '#sandbox' || h === '#/sandbox') {
      return '/sandbox';
    }
    if (p === '/playground' || p === '/playground/' || h === '#playground' || h === '#/playground') {
      return '/playground';
    }
    return '/';
  };

  const [currentPath, setCurrentPath] = useState<'/' | '/playground' | '/sandbox'>(getRouteFromLocation);

  const navigateTo = (path: '/' | '/playground' | '/sandbox') => {
    setCurrentPath(path);
    const hash = path === '/sandbox' ? '#sandbox' : path === '/playground' ? '#playground' : '';
    const targetUrl = `${basePath || ''}/${hash}`;
    window.history.pushState(null, '', targetUrl);
    if (path === '/playground') {
      setActiveTabTab('playground');
    }
  };

  useEffect(() => {
    const handleLocationChange = () => {
      const route = getRouteFromLocation();
      const h = window.location.hash;
      if (route === '/sandbox') {
        setCurrentPath('/sandbox');
      } else if (route === '/playground') {
        setCurrentPath('/playground');
        setActiveTabTab('playground');
      } else {
        setCurrentPath('/');
        if (h === '#learn' || h === '#/learn') setActiveTabTab('learn');
        else if (h === '#achievements' || h === '#/achievements') setActiveTabTab('achievements');
        else if (h === '#profile' || h === '#/profile') setActiveTabTab('profile');
        else setActiveTabTab('home');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Sync activeTab with path configuration
  useEffect(() => {
    if (currentPath === '/sandbox') {
      setActiveTabTab('playground');
    } else if (currentPath === '/playground') {
      setActiveTabTab('playground');
    }
  }, [currentPath]);
  
  // Quiz overlay state
  const [activeLessonForQuiz, setActiveLessonForQuiz] = useState<Lesson | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // Celebrating popup modal state
  const [celebratedAchievement, setCelebratedAchievement] = useState<string | null>(null);

  // Synchronous alert/toast notification state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const triggerToast = (msg: string) => {
    setToast({ message: msg, type: 'success' });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Sync accent color to document element class attributes
  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-accent-color', progress.accentColor || 'sky');
  }, [progress.accentColor]);

  // Synchronously fetch and load local storage on boot
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setProgress(JSON.parse(stored));
      }
      
      const storedCode = localStorage.getItem(PLAYGROUND_SAVE_KEY);
      if (storedCode) {
        setPlaygroundCode(storedCode);
      }

      // Automatically register daily active learning streaks
      const lastVisitStr = localStorage.getItem('dev1_last_visit_stamp');
      if (lastVisitStr) {
        const lastVisit = new Date(parseInt(lastVisitStr));
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - lastVisit.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          // Increment streak
          setProgress((prev) => {
            const next = { ...prev, streak: prev.streak + 1 };
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
            return next;
          });
        } else if (diffDays > 1) {
          // Reset streak to 1
          setProgress((prev) => {
            const next = { ...prev, streak: 1 };
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
            return next;
          });
        }
      }
      localStorage.setItem('dev1_last_visit_stamp', Date.now().toString());
    } catch (err) {
      console.error('Local Storage fetch failed: ', err);
    }
  }, []);

  // Sync theme changes to physical HTML node attributes
  useEffect(() => {
    const root = window.document.documentElement;
    
    const applyTheme = () => {
      if (progress.theme === 'system') {
        const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (isSystemDark) {
          root.classList.add('dark');
          root.classList.remove('light');
        } else {
          root.classList.add('light');
          root.classList.remove('dark');
        }
      } else if (progress.theme === 'light') {
        root.classList.add('light');
        root.classList.remove('dark');
      } else {
        root.classList.add('dark');
        root.classList.remove('light');
      }
    };

    applyTheme();

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (progress.theme === 'system') {
        applyTheme();
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [progress.theme]);

  // General updater of progress metrics
  const handleUpdateProgress = (updated: Partial<UserProgress>) => {
    setProgress((prev) => {
      const next = { ...prev, ...updated };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
      localStorage.setItem('dev1_last_saved_stamp', Date.now().toString());
      return next;
    });
  };

  // Complete Onboarding sequence
  const handleOnboardingComplete = (name: string, lang: AppLanguage, chosenAvatar: string) => {
    handleUpdateProgress({
      username: name,
      language: lang,
      avatar: chosenAvatar,
      streak: 1,
      xp: 0,
      completedLessons: [],
      quizzesTaken: 0,
      unlockedAchievements: []
    });
  };

  // Run Tip code template: Saves inside Playground, focuses playground tab instantly
  const handleRunCodeFromTip = (codeToRun: string) => {
    setPlaygroundCode(codeToRun);
    localStorage.setItem(PLAYGROUND_SAVE_KEY, codeToRun);
    navigateTo('/playground');
  };

  // Save changes from Playground scratchpad
  const handleSavePlaygroundCode = (updatedCode: string) => {
    setPlaygroundCode(updatedCode);
    localStorage.setItem(PLAYGROUND_SAVE_KEY, updatedCode);
  };

  // Auto-grader Quiz result complete handler
  const handleQuizComplete = (
    scorePct: number,
    correctCount: number,
    unlockCandidates: string[]
  ) => {
    if (!activeLessonForQuiz) return;
    
    // Compute newly earned XP (+10 XP per correct question completed)
    const xpEearned = correctCount * 10;
    
    // Accumulate lessons & quizzes count
    const levelUpgradedXp = progress.xp + xpEearned;
    const isNewLessonComplete = !progress.completedLessons.includes(activeLessonForQuiz.id);
    const updatedLessonsList = isNewLessonComplete
      ? [...progress.completedLessons, activeLessonForQuiz.id]
      : progress.completedLessons;

    // Filter newly unlocked Achievements
    const newAchievementsUnlockedList = [...progress.unlockedAchievements];
    let justUnlockedBadgeId: string | null = null;

    unlockCandidates.forEach(achId => {
      if (!newAchievementsUnlockedList.includes(achId)) {
        newAchievementsUnlockedList.push(achId);
        justUnlockedBadgeId = achId; // Show user celebratory notifications for the first new badge
      }
    });

    // Check advanced aggregate milestones (e.g. 5 quizzes taken earns Quiz Master!)
    const totalQuizzesCount = progress.quizzesTaken + 1;
    if (totalQuizzesCount >= 5 && !newAchievementsUnlockedList.includes('quiz_master')) {
      newAchievementsUnlockedList.push('quiz_master');
      justUnlockedBadgeId = 'quiz_master';
    }

    // Safely update general state
    handleUpdateProgress({
      xp: levelUpgradedXp,
      completedLessons: updatedLessonsList,
      quizzesTaken: totalQuizzesCount,
      quizScores: {
        ...progress.quizScores,
        [activeLessonForQuiz.id]: Math.max(progress.quizScores[activeLessonForQuiz.id] || 0, scorePct)
      },
      unlockedAchievements: newAchievementsUnlockedList
    });

    setIsQuizOpen(false);
    setActiveLessonForQuiz(null);

    // If unlocked a major achievement, trigger popup graphics celebration
    if (justUnlockedBadgeId) {
      setCelebratedAchievement(justUnlockedBadgeId);
    }
  };

  // Reset Progress entirely back to onboarding
  const handleResetProgress = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    localStorage.removeItem(PLAYGROUND_SAVE_KEY);
    localStorage.removeItem('dev1_html_projects_v3');
    localStorage.removeItem('dev1_last_backup_stamp');
    localStorage.removeItem('dev1_last_saved_stamp');
    setProgress(getDefaultProgress());
    setPlaygroundCode(DEFAULT_STARTER_CODE);
    setActiveTabTab('home');
    triggerToast('Data Reset Successfully');
  };

  const t = TRANSLATIONS[progress.language];

  // Block and display onboarding form first if username is empty
  if (!progress.username) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  // Intercept for complete, high-fidelity full screen Code Editor and Sandbox page simulation
  if (currentPath === '/sandbox' || activeTab === 'playground') {
    return (
      <div className="h-screen w-screen bg-[#010203] text-white overflow-hidden select-text">
        <AnimatePresence mode="wait">
          {currentPath === '/sandbox' ? (
            <motion.div
              key="sandbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full w-full"
            >
              <Sandbox
                code={playgroundCode}
                language={progress.language}
                onBack={() => navigateTo('/playground')}
              />
            </motion.div>
          ) : (
            <motion.div
              key="playground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full w-full"
            >
              <Playground
                language={progress.language}
                onSaveCode={handleSavePlaygroundCode}
                onRunCode={(code) => {
                  setPlaygroundCode(code);
                  localStorage.setItem(PLAYGROUND_SAVE_KEY, code);
                  navigateTo('/sandbox');
                }}
                onNavigateToModule={(tab) => {
                  setActiveTabTab(tab);
                  navigateTo('/');
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#010203] text-[#FFFFFF] font-sans antialiased pb-safe transition-colors duration-300">
      
      {/* Background Atmosphere Lights */}
      <div className="fixed top-0 left-0 right-0 h-96 bg-gradient-to-b from-[#07111a]/25 to-transparent pointer-events-none z-0" />

      {/* Main Container Wrapper */}
      <main className={`mx-auto px-4 pt-6 relative z-10 min-h-[calc(100vh-60px)] ${
        currentPath === '/sandbox' || activeTab === 'playground' 
          ? 'max-w-4xl lg:max-w-6xl w-full pb-8' 
          : 'max-w-md pb-24'
      }`}>
        
        <AnimatePresence mode="wait">
          
          {currentPath === '/sandbox' ? (
            <motion.div
              key="sandbox"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="h-full"
            >
              <Sandbox
                code={playgroundCode}
                language={progress.language}
                onBack={() => navigateTo('/playground')}
              />
            </motion.div>
          ) : (
            <>
              {/* TAB 1: Home Dashboard Screen */}
              {activeTab === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Dashboard
                    progress={progress}
                    onRunCodeFromTip={handleRunCodeFromTip}
                    onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
                    onChangeUsername={(name) => handleUpdateProgress({ username: name })}
                  />
                </motion.div>
              )}

              {/* TAB 2: Core Lessons / Curriculum Reader Screen */}
              {activeTab === 'learn' && (
                <motion.div
                  key="learn"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Curriculum
                    progress={progress}
                    language={progress.language}
                    onSelectLesson={(lesson) => {
                      setActiveLessonForQuiz(lesson);
                      setIsQuizOpen(true);
                    }}
                  />
                </motion.div>
              )}

              {/* TAB 3: Try-It HTML playground */}
              {activeTab === 'playground' && (
                <motion.div
                  key="playground"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="h-full"
                >
                  <Playground
                    initialCode={playgroundCode}
                    language={progress.language}
                    onSaveCode={handleSavePlaygroundCode}
                    onRunCode={(code) => {
                      setPlaygroundCode(code);
                      localStorage.setItem(PLAYGROUND_SAVE_KEY, code);
                      navigateTo('/sandbox');
                    }}
                  />
                </motion.div>
              )}

              {/* TAB 4: Trophy Achievements Page */}
              {activeTab === 'achievements' && (
                <motion.div
                  key="achievements"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center bg-[#07111a] border border-white/10 p-4 rounded-2xl select-none">
                    <div className="flex items-center gap-2.5">
                      <Award className="w-5 h-5 text-yellow-500 fill-yellow-500 animate-pulse" />
                      <div>
                        <h3 className="text-sm font-black text-white">{t.achievementsTitle}</h3>
                        <p className="text-[10px] text-[#94A3B8] font-mono leading-none mt-1">
                          Explore your earned trophies!
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-black bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-3 py-1 rounded-full shadow-inner">
                      {progress.unlockedAchievements.length} / {ACHIEVEMENTS.length}
                    </span>
                  </div>

                  {/* Complete, beautiful list detailing all achievements */}
                  <div className="grid grid-cols-1 gap-4">
                    {ACHIEVEMENTS.map((badge) => {
                      const isUnlocked = progress.unlockedAchievements.includes(badge.id);

                      return (
                        <motion.div
                          key={badge.id}
                          whileHover={{ scale: 1.01 }}
                          className={`p-5 rounded-2xl border flex items-center justify-between overflow-hidden relative transition-all shadow-lg ${
                            isUnlocked
                              ? 'bg-[#07111a] border-[#38BDF8]/40 shadow-sky-500/5'
                              : 'bg-[#07111a]/40 border-white/5 opacity-55'
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-4xl select-none ${
                              isUnlocked
                                ? 'bg-[#38BDF8]/10 border border-[#38BDF8]/20 shadow-inner'
                                : 'bg-black/30 border border-white/5'
                            }`}>
                              {badge.icon}
                            </div>
                            <div>
                              <h4 className="text-sm font-black text-white">
                                {progress.language === 'ha' ? badge.titleHa : progress.language === 'ar' ? badge.titleAr : badge.title}
                              </h4>
                              <p className="text-xs text-[#94A3B8] max-w-[200px] mt-1 line-clamp-2">
                                {progress.language === 'ha' ? badge.descHa : progress.language === 'ar' ? badge.descAr : badge.desc}
                              </p>
                            </div>
                          </div>

                          <div className="text-right font-mono">
                            <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded border ${
                              isUnlocked
                                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20'
                                : 'bg-black/40 text-slate-500 border-white/5'
                            }`}>
                              {isUnlocked ? t.unlockedText : t.lockedText}
                            </span>
                            <div className="text-[10px] text-yellow-500 font-bold mt-2 font-mono">
                              +{badge.xpReward} XP
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* TAB 5: Profile & Settings Screen */}
              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <ProfileSettings
                    progress={progress}
                    onUpdateProgress={handleUpdateProgress}
                    onResetProgress={handleResetProgress}
                    onShowToast={triggerToast}
                  />
                </motion.div>
              )}
            </>
          )}

        </AnimatePresence>

      </main>

      {/* Global Bottom sticky Navigation bar */}
      {currentPath !== '/sandbox' && (
        <Navigation
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTabTab(tab);
            if (tab === 'playground') {
              navigateTo('/playground');
            } else {
              navigateTo('/');
              window.location.hash = tab === 'home' ? '' : tab;
            }
          }}
          language={progress.language}
          xp={progress.xp}
          streak={progress.streak}
        />
      )}

      {/* FULLSCREEN OVERLAY 1: Detailed Hall of Fame Leaderboard */}
      <AnimatePresence>
        {isLeaderboardOpen && (
          <Leaderboard
            progress={progress}
            onClose={() => setIsLeaderboardOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* FULLSCREEN OVERLAY 2: Automatic Quiz workspace */}
      <AnimatePresence>
        {isQuizOpen && activeLessonForQuiz && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-[#010203]/98 backdrop-blur-xl p-4 flex items-center justify-center">
            <div className="w-full max-w-sm">
              <Quiz
                lesson={activeLessonForQuiz}
                language={progress.language}
                onQuizComplete={handleQuizComplete}
                onClose={() => {
                  setIsQuizOpen(false);
                  setActiveLessonForQuiz(null);
                }}
              />
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* GLOBAL CELEBRATION MODAL OVERLAY: Displays big icons when a milestone is achieved */}
      <AnimatePresence>
        {celebratedAchievement && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCelebratedAchievement(null)}
              className="absolute inset-0 bg-[#010203]/95 backdrop-blur-md"
            />
            {/* Celebration Card */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-gradient-to-b from-yellow-500/15 to-[#07111a] border border-yellow-500/40 p-6 rounded-2xl w-full max-w-xs text-center relative z-10 shadow-2xl space-y-4"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl select-none leading-none animate-bounce">
                👑
              </div>
              
              <div className="pt-4">
                <span className="text-[10px] uppercase font-bold text-yellow-400 border border-yellow-500/20 bg-yellow-500/10 px-3 py-1 rounded-full font-mono select-none">
                  New Achievement Unlocked!
                </span>
              </div>

              {/* Find badge info */}
              {(() => {
                const targetBadge = ACHIEVEMENTS.find(a => a.id === celebratedAchievement);
                if (!targetBadge) return null;
                return (
                  <div className="space-y-3">
                    <div className="text-6xl my-2 leading-none select-none">{targetBadge.icon}</div>
                    <h3 className="text-base font-black text-white">
                      {progress.language === 'ha' ? targetBadge.titleHa : progress.language === 'ar' ? targetBadge.titleAr : targetBadge.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {progress.language === 'ha' ? targetBadge.descHa : progress.language === 'ar' ? targetBadge.descAr : targetBadge.desc}
                    </p>
                    <div className="text-xs text-[#38BDF8] font-mono whitespace-nowrap bg-sky-500/10 border border-sky-500/20 py-1.5 rounded-lg">
                      Reward: +{targetBadge.xpReward} XP earned!
                    </div>
                  </div>
                );
              })()}

              <button
                onClick={() => setCelebratedAchievement(null)}
                className="w-full bg-[#38BDF8] hover:bg-[#00BFFF] text-black font-black uppercase text-xs tracking-wider py-3.5 rounded-xl shadow-lg transition-transform hover:scale-102 cursor-pointer mt-2"
              >
                Awesome!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GLOBAL TOAST OVERLAY */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#07111a] border border-emerald-500/40 text-emerald-400 px-5 py-3 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.8)] z-55 flex items-center gap-2.5 font-mono text-xs font-black min-w-[260px] max-w-[90vw] justify-center"
          >
            <span className="text-xs bg-emerald-500/10 text-emerald-400 rounded-full w-5 h-5 flex items-center justify-center border border-emerald-500/20 shadow-inner">
              ✓
            </span>
            <span className="tracking-wide text-[11px] font-bold text-white font-sans">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
