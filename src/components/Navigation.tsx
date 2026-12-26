import { Home, BookOpen, Code, Award, User } from 'lucide-react';
import { AppLanguage, UserProgress } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface NavigationProps {
  activeTab: 'home' | 'learn' | 'playground' | 'achievements' | 'profile';
  setActiveTab: (tab: 'home' | 'learn' | 'playground' | 'achievements' | 'profile') => void;
  language: AppLanguage;
  xp: number;
  streak: number;
}

export default function Navigation({
  activeTab,
  setActiveTab,
  language,
  xp,
  streak
}: NavigationProps) {
  const t = TRANSLATIONS[language];

  const items = [
    { id: 'home', label: t.homeTitle, icon: Home },
    { id: 'learn', label: t.learnTitle, icon: BookOpen },
    { id: 'playground', label: t.playgroundTitle, icon: Code },
    { id: 'achievements', label: t.achievementsTitle, icon: Award },
    { id: 'profile', label: t.profileTitle, icon: User },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#07111a]/95 backdrop-blur-lg border-t border-white/10 shadow-lg shadow-black/80 pb-safe">
      <div className="max-w-md mx-auto px-4 py-2 flex justify-around items-center">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          const IconComponent = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-300 relative group cursor-pointer"
            >
              {/* Active Glow Accent */}
              {isActive && (
                <span className="absolute -top-2 w-8 h-1 rounded-full bg-gradient-to-r from-[#00BFFF] to-[#38BDF8] shadow-[0_0_12px_#38BDF8]" />
              )}

              <IconComponent
                className={`w-6 h-6 transition-all duration-300 ${
                  isActive
                    ? 'text-[#38BDF8] scale-110 drop-shadow-[0_0_6px_#00BFFF]'
                    : 'text-[#94A3B8] group-hover:text-white group-hover:scale-105'
                }`}
              />

              <span
                className={`text-[10px] sm:text-xs mt-1 font-medium transition-colors duration-300 ${
                  isActive ? 'text-white font-semibold' : 'text-[#94A3B8] group-hover:text-slate-200'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
