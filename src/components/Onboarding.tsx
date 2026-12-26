import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { AppLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import BrandLogo from './BrandLogo';

interface OnboardingProps {
  onComplete: (username: string, language: AppLanguage, avatar: string) => void;
}

const AVATARS = ['🤖', '👨‍💻', '👩‍💻', '🚀', '👾', '🦊', '🦁', '🐧', '👩‍🚀', '🦄', '🐆'];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [username, setUsername] = useState('');
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [selectedAvatar, setSelectedAvatar] = useState('👨‍💻');
  
  const [step, setStep] = useState<1 | 2>(1);

  const t = TRANSLATIONS[language];

  const handleNext = () => {
    if (username.trim()) {
      setStep(2);
    }
  };

  const handleFinish = () => {
    if (username.trim()) {
      onComplete(username.trim(), language, selectedAvatar);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#010203] flex flex-col justify-center items-center p-4">
      
      {/* Dynamic background lighting nodes */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#38BDF8]/10 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-sm bg-[#07111a] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6 relative z-10"
      >
        {/* Brand visual header representation */}
        <div className="text-center select-none space-y-2">
          <BrandLogo size="lg" className="mb-2" />
          <h1 className="text-slate-100 font-black text-xl tracking-tight">
            {t.brandName}
          </h1>
          <p className="text-[10px] text-slate-400 font-mono tracking-wider leading-none">
            Ubaidutech • {t.tagline}
          </p>
        </div>

        {step === 1 ? (
          <div className="space-y-4">
            <div className="text-center space-y-2 select-none">
              <h2 className="text-sm font-bold text-white uppercase tracking-widest font-mono">
                {t.onboardingTitle}
              </h2>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {t.onboardingSubtitle}
              </p>
            </div>

            {/* Language quick picker */}
            <div className="flex bg-black p-0.5 border border-white/5 rounded-xl select-none text-[9px] font-bold font-mono">
              {[
                { id: 'en', label: 'ENGLISH' },
                { id: 'ha', label: 'HAUSA' },
                { id: 'ar', label: 'العربية' }
              ].map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => setLanguage(lang.id as AppLanguage)}
                  className={`flex-1 py-2 rounded-lg cursor-pointer ${
                    language === lang.id
                      ? 'bg-[#38BDF8] text-black font-black'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            {/* Username Input field container */}
            <div className="space-y-1">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                maxLength={15}
                placeholder={t.usernamePlaceholder}
                className="w-full bg-black border border-white/10 focus:border-[#38BDF8] text-white text-center font-bold placeholder-[#94A3B8]/50 rounded-xl px-4 py-3.5 text-sm outline-none transition-all focus:ring-1 focus:ring-[#38BDF8]/30 shadow-inner"
              />
            </div>

            <button
              onClick={handleNext}
              disabled={!username.trim()}
              className="w-full bg-gradient-to-r from-[#00BFFF] to-[#38BDF8] disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-black font-black uppercase text-xs tracking-wider py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Choose Avatar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center space-y-1 select-none">
              <h2 className="text-sm font-bold text-white uppercase tracking-widest font-mono">
                Select Your Avatar Character
              </h2>
              <p className="text-xs text-slate-400">
                Pick a dynamic emoji representer for your leaderboard list.
              </p>
            </div>

            {/* Large avatar display node */}
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-4xl mx-auto shadow-inner select-none animate-pulse">
              {selectedAvatar}
            </div>

            {/* Avatars scroll container */}
            <div className="grid grid-cols-4 gap-2 max-h-[140px] overflow-y-auto p-1.5 style-scrollbar">
              {AVATARS.map((av) => {
                const isSelected = selectedAvatar === av;
                return (
                  <button
                    key={av}
                    onClick={() => setSelectedAvatar(av)}
                    className={`p-3 text-2xl rounded-xl border flex items-center justify-center transition-all select-none cursor-pointer ${
                      isSelected
                        ? 'bg-sky-500/15 border-sky-400 scale-105 shadow-md shadow-sky-500/10'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    {av}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-3.5 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-xl transition-all font-bold uppercase text-[10px] cursor-pointer"
              >
                Back
              </button>
              
              <button
                onClick={handleFinish}
                className="flex-1 bg-gradient-to-r from-[#00BFFF] to-[#38BDF8] text-black font-black uppercase text-xs tracking-wider py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{t.startLearning}</span>
                <Sparkles className="w-3.5 h-3.5 text-black" />
              </button>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
}
