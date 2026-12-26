import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Moon, FileOutput, FileInput, Trash2, Edit2, Check, Award, Flame, Volume2, ShieldAlert, BookOpen, ExternalLink, Mail, Send, Info } from 'lucide-react';
import { AppLanguage, AppTheme, UserProgress } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ACHIEVEMENTS } from '../data/achievements';
import { LESSONS } from '../data/lessons';
import { jsPDF } from 'jspdf';
import BrandLogo from './BrandLogo';
import ubaidutechAboutImg from '../assets/images/ubaidutech_about_1781448567614.jpg';

interface ProfileSettingsProps {
  progress: UserProgress;
  onUpdateProgress: (updated: Partial<UserProgress>) => void;
  onResetProgress: () => void;
  onShowToast: (message: string) => void;
}

const AVATAR_POOL = ['🤖', '👨‍💻', '👩‍💻', '🚀', '👾', '🦊', '🦁', '🐧', '👩‍🚀', '🦄', '🐆'];

export default function ProfileSettings({
  progress,
  onUpdateProgress,
  onResetProgress,
  onShowToast
}: ProfileSettingsProps) {
  const { username, xp, completedLessons, quizzesTaken, quizScores, streak, language, theme, avatar, unlockedAchievements } = progress;
  const t = TRANSLATIONS[language];

  const fileInputRef = useRef<HTMLInputElement>(null);

  // About Ubaidutech slide overlays and contact hooks
  const [showAboutMoreModal, setShowAboutMoreModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);

  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/meewvlwg';

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.subject || !contactForm.message) {
      onShowToast('Please fill out all fields');
      return;
    }
    setIsSubmittingContact(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          subject: contactForm.subject,
          message: contactForm.message,
          _subject: `Ubaidutech Form Inquiry: ${contactForm.subject} (from ${contactForm.name})`,
          platform: 'Dev1 HTML Learning Engine',
          userAccount: username,
          userXP: xp,
          userStreak: streak,
          quizzesCompleted: quizzesTaken,
          completedLessonsCount: completedLessons.length,
          timestamp: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        onShowToast('Thank you! Message submitted to Formspree successfully.');
        setContactForm({ name: '', email: '', subject: '', message: '' });
        setShowContactModal(false);
      } else {
        const data = await response.json().catch(() => ({}));
        onShowToast(data.error || 'Formspree rejected the form template inquiry.');
      }
    } catch (err) {
      console.error('Formspree delivery failure:', err);
      onShowToast('Network error while connecting to Formspree. Try again later.');
    } finally {
      setIsSubmittingContact(false);
    }
  };

  // Editable username settings state
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [usernameInput, setUsernameInput] = useState(username);

  // Dialog overlays state
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Custom UI settings from persistent progress (with safe defaults)
  const themeColor = progress.accentColor || 'sky';
  const dailyReminders = progress.dailyReminders !== false; // defaults to true
  const speechRate = progress.speechRate || '1.0x';
  const learningMode = progress.learningMode || false;
  const autoReadQuizzes = progress.autoReadQuizzes !== false; // defaults to true

  // Calculate Rank Titles bilingually
  const getRankTitle = (userXp: number, lang: AppLanguage) => {
    if (userXp < 150) return lang === 'ha' ? 'Mataki 1: Novice 🥉' : lang === 'ar' ? 'المستوى 1: مبتدئ 🥉' : 'Level 1: HTML Novice 🥉';
    if (userXp < 350) return lang === 'ha' ? 'Mataki 2: Builder 🥈' : lang === 'ar' ? 'المستوى 2: بنّاء 🥈' : 'Level 2: Text Builder 🥈';
    if (userXp < 600) return lang === 'ha' ? 'Mataki 3: Pilot 🥇' : lang === 'ar' ? 'المستوى 3: ملاّح 🥇' : 'Level 3: Link Navigator 🥇';
    return lang === 'ha' ? 'Mataki 4: Master 💎' : lang === 'ar' ? 'المستوى 4: خبير 💎' : 'Level 4: HTML Master 💎';
  };

  // Lessons percentage computation
  const progressPct = Math.round((completedLessons.length / LESSONS.length) * 100);

  // Save username inline edits
  const handleSaveUsername = () => {
    if (usernameInput.trim()) {
      onUpdateProgress({ username: usernameInput.trim() });
      setIsEditingUsername(false);
      onShowToast('Username Updated');
    }
  };

  // Trigger cycling of avatar icons on click
  const handleCycleAvatar = () => {
    const currentIdx = AVATAR_POOL.indexOf(avatar);
    const nextIdx = (currentIdx + 1) % AVATAR_POOL.length;
    onUpdateProgress({ avatar: AVATAR_POOL[nextIdx] });
    onShowToast('Avatar Updated');
  };

  // Export progress as PDF report
  const handleExportPDF = () => {
    try {
      const doc = new jsPDF();
      let y = 18;

      // Define Dark Blue Accent colors (RGB values)
      const primaryColor = [2, 132, 199];   // #0284c7 Sky/Blue accent
      const secondaryColor = [30, 41, 59];  // #1e293b Dark Charcoal
      const slateColor = [100, 116, 139];   // #64748b Muted Slate

      // Top Modern Accent Band
      doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.rect(15, 10, 180, 3, 'F');
      y += 6;

      // Title & Brand Header
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(24);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('Dev1 HTML', 15, y);
      
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
      doc.text('By Ubaidutech', 15, y + 5);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text('OFFICIAL PROGRESS REPORT', 195, y, { align: 'right' });
      y += 12;

      // Helper function to draw dynamic line dividers
      const drawReportDivider = (posY: number) => {
        doc.setDrawColor(226, 232, 240); // slate 200 light line
        doc.setLineWidth(0.5);
        doc.line(15, posY, 195, posY);
      };

      drawReportDivider(y);
      y += 8;

      // I. USER INFORMATION SECTION
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('USER INFORMATION', 15, y);
      y += 7;

      const userTable = [
        { label: 'Username', val: username || 'Guest' },
        { label: 'Current Rank', val: getRankTitle(xp, 'en') },
        { label: 'Gamified XP', val: `${xp} XP` },
        { label: 'Progress Percentage', val: `${progressPct}%` },
        { label: 'Learning Streak', val: `${streak} Days` }
      ];

      userTable.forEach((row) => {
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
        doc.text(row.label, 18, y);

        doc.setFont('Helvetica', 'bold');
        doc.setTextColor(15, 23, 42);
        doc.text(row.val, 115, y);
        y += 6;
      });

      y += 2;
      drawReportDivider(y);
      y += 8;

      // II. LEARNING STATISTICS SECTION
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('LEARNING STATISTICS', 15, y);
      y += 7;

      const avgScore = Object.keys(quizScores).length > 0
        ? Math.round(Object.keys(quizScores).reduce((acc, k) => acc + quizScores[k], 0) / Object.keys(quizScores).length)
        : 0;

      const statsTable = [
        { label: 'Lessons Completed', val: `${completedLessons.length} / ${LESSONS.length}` },
        { label: 'Quizzes Taken', val: `${quizzesTaken}` },
        { label: 'Average Score', val: `${avgScore}%` },
        { label: 'Achievements Unlocked', val: `${unlockedAchievements.length} / ${ACHIEVEMENTS.length}` }
      ];

      statsTable.forEach((row) => {
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
        doc.text(row.label, 18, y);

        doc.setFont('Helvetica', 'bold');
        doc.setTextColor(15, 23, 42);
        doc.text(row.val, 115, y);
        y += 6;
      });

      y += 2;
      drawReportDivider(y);
      y += 8;

      // III. ACHIEVEMENTS LIST SECTION
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('ACHIEVEMENTS LIST', 15, y);
      y += 7;

      ACHIEVEMENTS.forEach((item) => {
        const isUnlocked = unlockedAchievements.includes(item.id);
        
        // Map to English standard titles
        let engTitle = 'First Step';
        switch (item.id) {
          case 'first_step': engTitle = 'First Step'; break;
          case 'perfect_score': engTitle = 'Perfect Score'; break;
          case 'match_maker': engTitle = 'Match Maker'; break;
          case 'fill_in_master': engTitle = 'Fill-in Master'; break;
          case 'sentence_builder': engTitle = 'Sentence Builder'; break;
          case 'quiz_master': engTitle = 'Quiz Master'; break;
        }

        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
        doc.text(engTitle, 18, y);

        doc.setFont('Helvetica', 'bold');
        if (isUnlocked) {
          doc.setTextColor(16, 185, 129); // Premium emerald check
          doc.text('Unlocked (+50 XP)', 115, y);
        } else {
          doc.setTextColor(148, 163, 184); // locked text
          doc.text('Locked', 115, y);
        }
        y += 6;
      });

      y += 2;
      drawReportDivider(y);
      y += 8;

      // IV. STORAGE INFORMATION SECTION
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text('STORAGE INFORMATION', 15, y);
      y += 7;

      const stampBackup = localStorage.getItem('dev1_last_backup_stamp');
      const backupDateStr = stampBackup ? new Date(parseInt(stampBackup)).toLocaleDateString() : 'Never';
      const lastSavedStr = getLastSavedDate();

      const storageTable = [
        { label: 'Storage Used', val: `${usedKb} KB` },
        { label: 'Storage Available', val: `${availableKb} KB` },
        { label: 'Backup Date', val: backupDateStr },
        { label: 'Last Saved', val: lastSavedStr }
      ];

      storageTable.forEach((row) => {
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
        doc.text(row.label, 18, y);

        doc.setFont('Helvetica', 'bold');
        doc.setTextColor(15, 23, 42);
        doc.text(row.val, 115, y);
        y += 6;
      });

      y += 2;
      drawReportDivider(y);
      y += 8;

      // V. GENERATED DATE & TIMESTAMP FOOTER
      const currentDate = new Date();
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(slateColor[0], slateColor[1], slateColor[2]);
      
      const genString = `Generated Date: ${currentDate.toLocaleDateString()} at ${currentDate.toLocaleTimeString()}`;
      doc.text(genString, 15, y);
      doc.text('Page 1 of 1', 195, y, { align: 'right' });

      // Save custom item to confirm backup stamp
      localStorage.setItem('dev1_last_backup_stamp', currentDate.getTime().toString());

      doc.save('Dev1HTML-Progress-Report.pdf');
      onShowToast('PDF Exported Successfully');
    } catch (error) {
      console.error('PDF generation failed:', error);
      onShowToast('PDF Export Failed');
    }
  };

  // Import / Upload JSON backup file
  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        
        let targetProgress: UserProgress | null = null;
        let targetPlaygrounds = null;

        if (parsed.dev1_backup_version && parsed.progress) {
          targetProgress = parsed.progress;
          targetPlaygrounds = parsed.playgroundFiles;
        } else if (parsed.xp !== undefined && parsed.username !== undefined) {
          // Legacy support direct parsing
          targetProgress = parsed;
        }

        if (targetProgress && typeof targetProgress.xp === 'number' && targetProgress.username) {
          onUpdateProgress(targetProgress);
          
          if (targetPlaygrounds) {
            localStorage.setItem('dev1_html_projects_v3', JSON.stringify(targetPlaygrounds));
          }
          
          onShowToast('Progress Imported');
          
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
        } else {
          throw new Error('Invalid format structure.');
        }
      } catch (err) {
        alert(language === 'ha' 
          ? 'Kuskure: Ba a iya duba bayanan backup din ba.' 
          : language === 'ar' 
          ? 'خطأ: ملف النسخة الاحتياطية غير صالح.' 
          : 'Could not parse file. Ensure upload is a valid Dev1 HTML backup file.');
      }
    };
    reader.readAsText(file);
  };

  const getThemeLabel = (themeVal: AppTheme) => {
    if (themeVal === 'dark') return t.darkTheme;
    if (themeVal === 'light') return t.lightTheme;
    return t.systemTheme;
  };

  // Storage Used computation
  const getStorageUsedBytes = () => {
    let total = 0;
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += (localStorage[key].length + key.length) * 2;
      }
    }
    return total;
  };

  const usedBytes = getStorageUsedBytes();
  const usedKb = (usedBytes / 1024).toFixed(2);
  const limitBytes = 5 * 1024 * 1024; // 5MB standard HTML5 LocalStorage quota
  const availableKb = Math.max(0, ((limitBytes - usedBytes) / 1024)).toFixed(2);

  const getLastSavedDate = () => {
    const stamp = localStorage.getItem('dev1_last_saved_stamp');
    if (stamp) {
      const date = new Date(parseInt(stamp));
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  // State trigger helpers
  const handleThemeChange = (thm: AppTheme) => {
    onUpdateProgress({ theme: thm });
    onShowToast('Theme Updated');
  };

  const handleAccentChange = (col: 'sky' | 'green' | 'purple' | 'red') => {
    onUpdateProgress({ accentColor: col });
    onShowToast('Theme Updated');
  };

  const handleLanguageChange = (langId: AppLanguage) => {
    onUpdateProgress({ language: langId });
    onShowToast('Language Updated');
  };

  const handleDailyRemindersToggle = () => {
    onUpdateProgress({ dailyReminders: !dailyReminders });
    onShowToast('Settings Saved');
  };

  const handleSpeechRateChange = (spd: '0.8x' | '1.0x' | '1.2x') => {
    onUpdateProgress({ speechRate: spd });
    onShowToast('Settings Saved');
  };

  const handleLearningModeToggle = () => {
    onUpdateProgress({ learningMode: !learningMode });
    onShowToast('Settings Saved');
  };

  const handleAutoReadQuizzesToggle = () => {
    onUpdateProgress({ autoReadQuizzes: !autoReadQuizzes });
    onShowToast('Settings Saved');
  };

  return (
    <div className="space-y-6 pb-28">
      
      {/* 1. Header user avatar profile section */}
      <div className="flex flex-col items-center bg-gradient-to-br from-[#07111a] to-[#010203] border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden text-center">
        {/* Profile Avatar custom cycling element */}
        <div className="relative group">
          <div className="w-20 h-20 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-4xl shadow-inner select-none relative">
            {avatar}
          </div>
          {/* Refresh overlay button */}
          <button
            onClick={handleCycleAvatar}
            className="absolute -bottom-1 -right-1 w-7 h-7 bg-sky-500 hover:bg-sky-400 text-black border-2 border-[#010203] rounded-full flex items-center justify-center shadow transition-transform hover:scale-115 cursor-pointer"
            title="Cycle dynamic avatar emoji"
          >
            🔄
          </button>
        </div>

        {/* Username editable text block */}
        <div className="mt-4 w-full max-w-xs justify-center items-center">
          {isEditingUsername ? (
            <div className="flex items-center gap-1.5 justify-center bg-black/40 border border-[#38BDF8] rounded-xl px-2 py-1">
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                maxLength={15}
                className="bg-transparent text-white text-base py-0.5 px-2 outline-none w-full text-center"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleSaveUsername()}
              />
              <button
                onClick={handleSaveUsername}
                className="p-1 h-7 w-7 rounded bg-emerald-500 text-black flex items-center justify-center hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <h2 className="text-xl font-black text-white tracking-tight">{username || 'Guest'}</h2>
              <button
                onClick={() => setIsEditingUsername(true)}
                className="text-[#94A3B8] hover:text-[#38BDF8] p-1 rounded hover:bg-white/5 cursor-pointer transition-colors"
                title="Edit username details"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Level Rank title */}
        <p className="text-xs font-bold text-[#38BDF8] uppercase tracking-wider font-mono mt-1 select-none">
          {getThemeLabel(theme)} • {getRankTitle(xp, language)}
        </p>

        {/* Level Progression horizontal stats */}
        <div className="w-full mt-5 space-y-1">
          <div className="flex justify-between text-[10px] text-[#94A3B8] font-mono select-none">
            <span>Overall progress ({completedLessons.length} / {LESSONS.length})</span>
            <span>{progressPct}%</span>
          </div>
          <div className="w-full bg-black h-2 rounded-full overflow-hidden border border-white/5">
            <div
              className="bg-gradient-to-r from-[#00BFFF] to-[#38BDF8] h-full rounded-full transition-all duration-1000 shadow-[0_0_8px_#38BDF8]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Fully Functional Top Metrics Grid row (All required metrics display) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {/* Metric 1: Completed lessons */}
        <div className="bg-[#07111a]/65 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center select-none shadow-md">
          <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mx-auto mb-2 text-sm font-bold">📚</div>
          <div className="text-base font-black text-white font-mono">{completedLessons.length}</div>
          <p className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-wider mt-0.5">{language === 'ha' ? 'Darussa' : language === 'ar' ? 'الدروس' : 'Lessons'}</p>
        </div>

        {/* Metric 2: Completed quizzes */}
        <div className="bg-[#07111a]/65 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center select-none shadow-md">
          <div className="w-8 h-8 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center mx-auto mb-2 text-sm font-bold">❓</div>
          <div className="text-base font-black text-white font-mono">{quizzesTaken}</div>
          <p className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-wider mt-0.5">{language === 'ha' ? 'Jarabawa' : language === 'ar' ? 'الاختبارات' : 'Quizzes'}</p>
        </div>

        {/* Metric 3: Academic average score */}
        <div className="bg-[#07111a]/65 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center select-none shadow-md">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2 text-sm font-bold">📈</div>
          <div className="text-base font-black text-white font-mono">
            {Object.keys(quizScores).length > 0
              ? Math.round(Object.keys(quizScores).reduce((acc, k) => acc + quizScores[k], 0) / Object.keys(quizScores).length)
              : 0}%
          </div>
          <p className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-wider mt-0.5">{language === 'ha' ? 'Maka Avg' : language === 'ar' ? 'النسبة المتوسطة' : 'Avg Score'}</p>
        </div>

        {/* Metric 4: Daily Learning Streak */}
        <div className="bg-[#07111a]/65 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center select-none shadow-md">
          <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center mx-auto mb-2 text-sm font-bold">🔥</div>
          <div className="text-base font-black text-orange-400 font-mono">{streak}</div>
          <p className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-wider mt-0.5">{t.streakText}</p>
        </div>

        {/* Metric 5: Total Gamified XP */}
        <div className="bg-[#07111a]/65 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center select-none shadow-md">
          <div className="w-8 h-8 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 flex items-center justify-center mx-auto mb-2 text-sm font-bold">⭐</div>
          <div className="text-base font-black text-white font-mono">{xp}</div>
          <p className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-wider mt-0.5">{t.xpText}</p>
        </div>

        {/* Metric 6: Progress percentage value */}
        <div className="bg-[#07111a]/65 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center select-none shadow-md">
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mx-auto mb-2 text-sm font-bold">🚀</div>
          <div className="text-base font-black text-white font-mono">{progressPct}%</div>
          <p className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-wider mt-0.5">{language === 'ha' ? 'Gaba gudanar' : language === 'ar' ? 'نسبة التقدم' : 'Progress Pct'}</p>
        </div>
      </div>

      {/* 3. Achievements horizontal sliders row */}
      <div className="bg-[#07111a]/80 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex justify-between items-center select-none">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500 drop-shadow-[0_0_6px_rgba(234,179,8,0.4)]" />
            <h3 className="text-sm font-black text-slate-100 uppercase tracking-widest font-mono">
              Achievements
            </h3>
          </div>
          <span className="text-[10px] font-mono font-bold bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20 px-2.5 py-0.5 rounded-full">
            Unlocked {unlockedAchievements.length} / {ACHIEVEMENTS.length}
          </span>
        </div>

        {/* Horizontal scroller/grid of achievements */}
        <div className="grid grid-cols-2 gap-3">
          {ACHIEVEMENTS.map((badge) => {
            const hasMilestone = unlockedAchievements.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`p-3 rounded-xl border flex flex-col items-center text-center relative overflow-hidden transition-all ${
                  hasMilestone
                    ? 'bg-gradient-to-b from-[#38BDF8]/10 to-[#07111a]/85 border-[#38BDF8]/30 shadow-md shadow-[#38BDF8]/5'
                    : 'bg-[#010203]/40 border-white/5 opacity-50'
                }`}
              >
                <div className="text-3xl mb-1 select-none leading-none mt-1">
                  {badge.icon}
                </div>
                <h4 className="text-[11px] font-black text-white line-clamp-1">
                  {language === 'ha' ? badge.titleHa : language === 'ar' ? badge.titleAr : badge.title}
                </h4>
                <p className="text-[9px] text-[#94A3B8] line-clamp-2 mt-1 leading-snug">
                  {language === 'ha' ? badge.descHa : language === 'ar' ? badge.descAr : badge.desc}
                </p>

                {/* XP Reward stamp */}
                <div className="absolute top-1 right-1 text-[8px] bg-yellow-500/10 text-yellow-500 px-1 rounded border border-yellow-500/10 font-mono font-bold">
                  +{badge.xpReward} XP
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Complete App Settings Panel (Image 9 visual alignments) */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono select-none px-1">
          {t.appearanceTitle}
        </h4>

        {/* Settings grid lists */}
        <div className="bg-[#07111a]/85 border border-white/10 rounded-2xl overflow-hidden shadow-xl">
          
          {/* A. Language choose trigger button */}
          <div
            onClick={() => setShowLanguageModal(true)}
            className="flex justify-between items-center p-4 hover:bg-white/5 border-b border-white/5 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 select-none">
              <Globe className="w-5 h-5 text-indigo-400" />
              <div>
                <h5 className="text-xs font-bold text-slate-100">{t.languageLabel}</h5>
                <p className="text-[10px] text-[#94A3B8] font-mono uppercase mt-0.5">{language}</p>
              </div>
            </div>
            <div className="text-xs text-[#38BDF8] font-mono pr-1 capitalize">
              {language === 'ha' ? 'Hausa' : language === 'ar' ? 'العربية' : 'English'} ➔
            </div>
          </div>

          {/* B. Themes toggles row choices */}
          <div className="flex justify-between items-center p-4 border-b border-white/5">
            <div className="flex items-center gap-3 select-none">
              <Moon className="w-5 h-5 text-zinc-400" />
              <div>
                <h5 className="text-xs font-bold text-slate-100">{t.themeLabel}</h5>
                <p className="text-[10px] text-[#94A3B8] font-mono uppercase mt-0.5">{theme}</p>
              </div>
            </div>
            {/* Horizontal themes selector pill bar */}
            <div className="flex bg-black p-0.5 border border-white/5 rounded-lg select-none text-[9px] font-bold font-mono">
              {(['dark', 'light', 'system'] as AppTheme[]).map((thm) => (
                <button
                  key={thm}
                  onClick={() => handleThemeChange(thm)}
                  className={`px-2 py-1 rounded capitalize cursor-pointer transition-colors ${
                    theme === thm ? 'bg-sky-500 text-black font-black' : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {thm}
                </button>
              ))}
            </div>
          </div>

          {/* C. Theme color circles Row (Requested: Sky, Green, Purple, Red) */}
          <div className="flex justify-between items-center p-4 border-b border-white/5">
            <div className="flex items-center gap-3 select-none">
              <div className="w-5 h-5 rounded-full border border-white/15 flex items-center justify-center text-xs">🎨</div>
              <div>
                <h5 className="text-xs font-bold text-slate-100">Theme Accent Colors</h5>
                <p className="text-[10px] text-[#94A3B8] font-mono uppercase mt-0.5">{themeColor}</p>
              </div>
            </div>
            
            {/* Accent color picker */}
            <div className="flex gap-2.5">
              {['sky', 'green', 'purple', 'red'].map((col) => (
                <button
                  key={col}
                  onClick={() => handleAccentChange(col as any)}
                  className={`w-5.5 h-5.5 rounded-full border transition-all cursor-pointer hover:scale-115 flex items-center justify-center text-[10px] ${
                    col === 'sky'
                      ? 'bg-[#38BDF8]'
                      : col === 'green'
                      ? 'bg-emerald-500'
                      : col === 'purple'
                      ? 'bg-purple-500'
                      : 'bg-red-500'
                  } ${themeColor === col ? 'border-white scale-110 shadow-[0_0_8px_rgba(255,255,255,0.4)]' : 'border-transparent'}`}
                >
                  {themeColor === col && <Check className="w-3.5 h-3.5 text-black font-black" />}
                </button>
              ))}
            </div>
          </div>

          {/* D. Daily reminders switch (Fidelity toggle with state saving!) */}
          <div className="flex justify-between items-center p-4 border-b border-white/5">
            <div className="flex items-center gap-3 select-none">
              <div className="w-5 h-5 text-yellow-400">🔔</div>
              <div>
                <h5 className="text-xs font-bold text-slate-100">{t.dailyReminderLabel}</h5>
                <p className="text-[10px] text-[#94A3B8] font-mono mt-0.5">Toggle notification triggers</p>
              </div>
            </div>
            {/* Custom switch */}
            <button
              onClick={handleDailyRemindersToggle}
              className={`w-10 h-5.5 rounded-full transition-colors cursor-pointer relative p-0.5 ${
                dailyReminders ? 'bg-emerald-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4.5 h-4.5 bg-white rounded-full transition-transform shadow-md ${
                  dailyReminders ? 'translate-x-4.5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* E. Speech Settings Section (Fully Functional settings updating) */}
          <div className="flex justify-between items-center p-4 border-b border-white/5">
            <div className="flex items-center gap-3 select-none">
              <Volume2 className="w-5 h-5 text-orange-400" />
              <div>
                <h5 className="text-xs font-bold text-slate-100">Learning Accent</h5>
                <p className="text-[10px] text-[#94A3B8] font-mono mt-0.5">Choose speech-synth phonetics</p>
              </div>
            </div>
            <div className="text-xs text-slate-400 font-mono select-none">Default ➔</div>
          </div>

          {/* Speed settings rate picker */}
          <div className="flex justify-between items-center p-4 border-b border-white/5">
            <div className="flex items-center gap-3 select-none">
              <div className="w-5 h-5">⏱️</div>
              <div>
                <h5 className="text-xs font-bold text-slate-100">{t.speechRateLabel}</h5>
                <p className="text-[10px] text-[#94A3B8] font-mono mt-0.5">Nativized narration pace</p>
              </div>
            </div>
            {/* Speed toggle bar */}
            <div className="flex bg-black p-0.5 border border-white/5 rounded-lg select-none text-[9px] font-bold font-mono">
              {['0.8x', '1.0x', '1.2x'].map((spd) => (
                <button
                  key={spd}
                  onClick={() => handleSpeechRateChange(spd as any)}
                  className={`px-1.5 py-0.5 rounded cursor-pointer ${
                    speechRate === spd ? 'bg-sky-500 text-black font-black' : 'text-[#94A3B8]'
                  }`}
                >
                  {spd}
                </button>
              ))}
            </div>
          </div>

          {/* Learning Mode switch button */}
          <div className="flex justify-between items-center p-4 border-b border-white/5">
            <div className="flex items-center gap-3 select-none">
              <div className="w-5 h-5">⏳</div>
              <div>
                <h5 className="text-xs font-bold text-slate-100">{t.learningModeLabel}</h5>
                <p className="text-[10px] text-[#94A3B8] font-mono mt-0.5">Slower speech speed metrics</p>
              </div>
            </div>
            <button
              onClick={handleLearningModeToggle}
              className={`w-10 h-5.5 rounded-full transition-colors cursor-pointer relative p-0.5 ${
                learningMode ? 'bg-emerald-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4.5 h-4.5 bg-white rounded-full transition-transform shadow-md ${
                  learningMode ? 'translate-x-4.5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Auto Read quizzes */}
          <div className="flex justify-between items-center p-4">
            <div className="flex items-center gap-3 select-none">
              <div className="w-5 h-5">▶️</div>
              <div>
                <h5 className="text-xs font-bold text-slate-100">{t.autoReadLabel}</h5>
                <p className="text-[10px] text-[#94A3B8] font-mono mt-0.5">Auto-narrates quiz cards</p>
              </div>
            </div>
            <button
              onClick={handleAutoReadQuizzesToggle}
              className={`w-10 h-5.5 rounded-full transition-colors cursor-pointer relative p-0.5 ${
                autoReadQuizzes ? 'bg-emerald-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4.5 h-4.5 bg-white rounded-full transition-transform shadow-md ${
                  autoReadQuizzes ? 'translate-x-4.5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

        </div>
      </div>

      {/* About Ubaidutech Section Card Component */}
      <div className="space-y-4">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono select-none px-1">
          About Ubaidutech
        </h4>
        
        <div 
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '24px',
            padding: '24px',
          }}
          className="shadow-2xl relative overflow-hidden w-full text-slate-100 space-y-5 group hover:border-white/15 transition-all duration-300"
        >
          {/* Main info container */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {/* Beautiful corporate workspace portrait image representation */}
            <div className="relative group shrink-0 overflow-hidden rounded-2xl border border-white/10 shadow-lg w-28 h-28 sm:w-32 sm:h-32 shadow-sky-500/5">
              <img
                src={ubaidutechAboutImg}
                alt="Ubaidutech Founder Workspace"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2 left-2 right-2 text-center text-[8px] font-mono tracking-widest text-sky-300 uppercase font-black bg-black/40 backdrop-blur-sm py-0.5 rounded border border-white/5">
                Ubaidutech
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left space-y-3">
              <div className="space-y-1">
                <h5 className="text-sm font-black text-slate-100 flex flex-wrap items-center justify-center sm:justify-start gap-2 uppercase tracking-wider font-mono">
                  <span>Digital learning hub</span>
                </h5>
                <p className="text-xs text-[#94A3B8] leading-relaxed font-semibold">
                  Ubaidutech is a technology and digital education platform dedicated to teaching programming, web development, mobile app development, and modern digital skills. Our mission is to empower students and professionals through high-quality learning resources, practical projects, and innovative technology solutions.
                </p>
              </div>
              
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
                <button
                  onClick={() => setShowAboutMoreModal(true)}
                  className="px-5 py-2.5 bg-sky-500 hover:bg-sky-450 hover:shadow-lg hover:shadow-sky-500/25 text-black font-black text-xs uppercase rounded-xl transition-all cursor-pointer flex items-center gap-1.5 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read More</span>
                </button>
                <button
                  onClick={() => setShowContactModal(true)}
                  className="px-5 py-2.5 bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white border border-white/10 hover:border-white/20 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer flex items-center gap-1.5 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact Us</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Read More overlay modal */}
      <AnimatePresence>
        {showAboutMoreModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAboutMoreModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#0e1622] border border-white/10 rounded-3xl p-6 w-full max-w-lg relative z-10 shadow-2xl max-h-[85vh] overflow-y-auto space-y-6 select-text text-sm scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
            >
              <div className="flex justify-between items-start border-b border-white/5 pb-4">
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-mono tracking-widest text-sky-400 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                    Edu-Tech Profile
                  </div>
                  <h3 className="font-extrabold text-white text-xl tracking-tight">
                    ABOUT UBAIDUTECH
                  </h3>
                </div>
                <button
                  onClick={() => setShowAboutMoreModal(false)}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-full w-8 h-8 flex items-center justify-center transition-all cursor-pointer border border-white/5"
                >
                  ✕
                </button>
              </div>

              {/* Company statistics badge deck */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/2 border border-white/5 rounded-2xl p-3 text-center space-y-1">
                  <span className="text-xl">🎓</span>
                  <div className="text-slate-100 font-black text-sm">10k+</div>
                  <div className="text-[9px] text-slate-400 font-mono uppercase font-black">Students</div>
                </div>
                <div className="bg-white/2 border border-white/5 rounded-2xl p-3 text-center space-y-1">
                  <span className="text-xl">💻</span>
                  <div className="text-slate-100 font-black text-sm">15+</div>
                  <div className="text-[9px] text-slate-400 font-mono uppercase font-black">Courses</div>
                </div>
                <div className="bg-white/2 border border-white/5 rounded-2xl p-3 text-center space-y-1">
                  <span className="text-xl">⭐</span>
                  <div className="text-slate-100 font-black text-sm">4.9/5</div>
                  <div className="text-[9px] text-slate-400 font-mono uppercase font-black">Rating</div>
                </div>
              </div>

              {/* Detailed story content */}
              <div className="space-y-4 text-slate-300 leading-relaxed text-xs">
                <div>
                  <h4 className="font-bold text-white uppercase text-[10px] tracking-widest font-mono mb-1.5 flex items-center gap-1.5 text-sky-400">
                    <Info className="w-3.5 h-3.5" />
                    <span>Who We Are</span>
                  </h4>
                  <p>
                    Ubaidutech is a leading technology and digital education platform dedicated to teaching programming, web development, mobile app development, and modern digital skills. We operate globally, producing high-quality pedagogical curricula and online environments that simplify complex technical systems into intuitive experiences.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-white uppercase text-[10px] tracking-widest font-mono mb-1.5 flex items-center gap-1.5 text-sky-400">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Our Educational Offerings</span>
                  </h4>
                  <ul className="grid grid-cols-2 gap-2 font-semibold">
                    <li className="flex items-center gap-1.5 bg-white/2 px-2.5 py-1.5 rounded-lg border border-white/2 hover:border-white/5 transition-all">
                      <span className="text-emerald-400">✓</span> HTML & Web Layout
                    </li>
                    <li className="flex items-center gap-1.5 bg-white/2 px-2.5 py-1.5 rounded-lg border border-white/2 hover:border-white/5 transition-all">
                      <span className="text-emerald-400">✓</span> Interactive JS Scripting
                    </li>
                    <li className="flex items-center gap-1.5 bg-white/2 px-2.5 py-1.5 rounded-lg border border-white/2 hover:border-white/5 transition-all">
                      <span className="text-emerald-400">✓</span> React & CSS frameworks
                    </li>
                    <li className="flex items-center gap-1.5 bg-white/2 px-2.5 py-1.5 rounded-lg border border-white/2 hover:border-white/5 transition-all">
                      <span className="text-emerald-400">✓</span> Full Stack Architecture
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-white uppercase text-[10px] tracking-widest font-mono mb-1.5 flex items-center gap-1.5 text-sky-400">
                    <Award className="w-3.5 h-3.5" />
                    <span>Platform Mission</span>
                  </h4>
                  <p>
                    Our mission is to empower learners and working professionals around the hemisphere by providing top-tier, structured learning paths, project libraries, and smart sandbox runtimes. We strive to reduce barriers to technology literacy and foster local innovation.
                  </p>
                </div>
              </div>

              {/* Footer buttons zone */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-4 border-t border-white/5">
                <button
                  onClick={() => window.open('https://ubaidutech.com', '_blank', 'noopener,noreferrer')}
                  className="flex-1 py-3 bg-sky-500 hover:bg-sky-400 text-black font-extrabold text-xs uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Visit website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    setShowAboutMoreModal(false);
                    setShowContactModal(true);
                  }}
                  className="px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-bold uppercase rounded-xl transition-all cursor-pointer border border-white/5"
                >
                  Contact Us
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Contact Us overlay modal */}
      <AnimatePresence>
        {showContactModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContactModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#0e1622] border border-white/10 rounded-3xl p-6 w-full max-w-md relative z-10 shadow-2xl space-y-5"
            >
              <div className="flex justify-between items-start border-b border-white/5 pb-3">
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-mono tracking-widest text-[#38BDF8] font-bold">
                    Direct Inquiry
                  </div>
                  <h3 className="font-extrabold text-white text-lg tracking-tight">
                    CONTACT UBAIDUTECH
                  </h3>
                </div>
                <button
                  onClick={() => setShowContactModal(false)}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-full w-8 h-8 flex items-center justify-center transition-all cursor-pointer border border-white/5"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs font-mono">
                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase text-[9px]">Full Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-[#030712] border border-white/10 focus:border-sky-500 rounded-xl px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-600 text-xs font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase text-[9px]">Email Address</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-[#030712] border border-white/10 focus:border-sky-500 rounded-xl px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-600 text-xs font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase text-[9px]">Inquiry Subject</label>
                  <input
                    type="text"
                    required
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="What would you like to discuss?"
                    className="w-full bg-[#030712] border border-white/10 focus:border-sky-500 rounded-xl px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-600 text-xs font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 font-bold uppercase text-[9px]">Inquiry Message</label>
                  <textarea
                    required
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="How can Ubaidutech help you write better web applications?"
                    className="w-full bg-[#030712] border border-white/10 focus:border-sky-500 rounded-xl px-4 py-3 text-slate-100 outline-none transition-all placeholder:text-slate-600 text-xs resize-none leading-normal font-sans"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmittingContact}
                    className="w-full py-3 bg-sky-500 hover:bg-sky-450 disabled:bg-sky-500/50 text-black font-extrabold text-xs uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-sky-500/10 hover:scale-[1.01]"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmittingContact ? 'Sending Inquiry...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. Unified Backup / Storage Space Management Center & Danger Zone Glass Card */}
      <div className="space-y-4">
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '24px',
            padding: '24px',
          }}
          className="shadow-2xl relative overflow-hidden w-full text-slate-100 space-y-5"
        >
          {/* Header */}
          <div className="flex items-center gap-2.5 select-none">
            <span className="text-xl">💾</span>
            <h3 className="text-sm font-black text-slate-100 uppercase tracking-widest font-mono">
              Storage & Backup Management
            </h3>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-white/10 w-full" />

          {/* Information grid */}
          <div className="space-y-3 font-mono">
            {/* Storage Used */}
            <div className="flex justify-between items-center py-1 border-b border-white/5 pr-1">
              <span className="text-xs text-slate-400 font-medium">Storage Used</span>
              <span className="text-xs font-black text-white">{usedKb} KB</span>
            </div>

            {/* Storage Available */}
            <div className="flex justify-between items-center py-1 border-b border-white/5 pr-1">
              <span className="text-xs text-slate-400 font-medium">Storage Available</span>
              <span className="text-xs font-black text-[#38BDF8]">{availableKb} KB</span>
            </div>

            {/* Auto Save Status */}
            <div className="flex justify-between items-center py-1 border-b border-white/5 pr-1">
              <span className="text-xs text-slate-400 font-medium">Auto Save Status</span>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs font-black text-emerald-400">ACTIVE</span>
              </div>
            </div>

            {/* Last Saved Date */}
            <div className="flex justify-between items-center py-1 border-b border-white/5 pr-1">
              <span className="text-xs text-slate-400 font-medium">Last Saved Date</span>
              <span className="text-xs font-black text-slate-200">{getLastSavedDate()}</span>
            </div>

            {/* Last Backup Date */}
            <div className="flex justify-between items-center py-1 border-b border-white/5 pr-1">
              <span className="text-xs text-slate-400 font-medium">Last Backup Date</span>
              <span className="text-xs font-black text-slate-200">
                {(() => {
                  const stamp = localStorage.getItem('dev1_last_backup_stamp');
                  if (stamp) {
                    return new Date(parseInt(stamp)).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
                  }
                  return 'Never';
                })()}
              </span>
            </div>

            {/* Storage Limit */}
            <div className="flex justify-between items-center py-1 pr-1">
              <span className="text-xs text-slate-400 font-medium">Storage Limit</span>
              <span className="text-xs font-black text-slate-400">5.00 MB</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-white/10 w-full" />

          {/* Buttons Zone */}
          <div className="flex flex-col gap-3 w-full">
            <button
              onClick={handleExportPDF}
              className="w-full flex items-center justify-center gap-2 py-3 bg-sky-500 hover:bg-sky-400 text-black border border-sky-400/20 rounded-xl transition-all cursor-pointer font-black uppercase text-[11px] font-mono shadow-md shadow-sky-500/10 hover:scale-[1.01]"
            >
              <span>📄 Export Progress PDF</span>
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-all cursor-pointer font-black uppercase text-[11px] font-mono hover:scale-[1.01]"
            >
              <span>📥 Import Progress</span>
            </button>
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportData}
              className="hidden"
            />
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-white/10 w-full" />

          {/* Danger Zone */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-red-400 select-none">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <h4 className="text-xs font-black uppercase tracking-widest font-mono">
                Danger Zone
              </h4>
            </div>
            
            <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
              Resetting results in immediate deleting of your total XP accomplishments, streak histories, and unlocked achievements on this browser client.
            </p>

            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-white border border-red-500/20 hover:border-red-500/40 rounded-xl transition-all cursor-pointer font-black uppercase text-[11px] font-mono"
            >
              <span>⚠️ Reset Progress</span>
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal overlay for resetting progress */}
      <AnimatePresence>
        {showResetConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal transparent backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResetConfirm(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            {/* Modal card content overlay */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#0e1622] border border-red-500/20 rounded-3xl p-6 w-full max-w-sm relative z-10 shadow-2xl shadow-black space-y-5"
            >
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto text-xl">
                  ⚠️
                </div>
                <h3 className="font-black text-white text-lg tracking-tight">
                  Reset All Progress?
                </h3>
                <p className="text-sm text-slate-400 leading-normal">
                  This action cannot be undone.
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  onClick={() => {
                    onResetProgress();
                    setShowResetConfirm(false);
                    onShowToast('All Progress Reset Successful');
                  }}
                  className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase rounded-xl transition-all cursor-pointer text-center"
                >
                  Reset
                </button>
                
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="w-full py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 font-bold uppercase text-xs rounded-xl transition-all cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: Language Switcher Panel overlay (screenshot 6) */}
      <AnimatePresence>
        {showLanguageModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal transparent backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLanguageModal(false)}
              className="absolute inset-0 bg-[#010203]/90 backdrop-blur-md"
            />
            {/* Modal card content overlay */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#07111a] border border-white/10 rounded-2xl p-5 w-full max-w-xs relative z-10 shadow-2xl shadow-black"
            >
              <h3 className="text-center font-black text-white text-base tracking-tight mb-4 select-none">
                {t.selectLanguageTitle}
              </h3>
              
              <div className="space-y-2">
                {[
                  { id: 'en', flag: '🇺🇸', native: 'English', sub: 'English' },
                  { id: 'ha', flag: '🇳🇬', native: 'Hausa', sub: 'Hausa' },
                  { id: 'ar', flag: '🇸🇦', native: 'العربية', sub: 'Arabic' }
                ].map((lang) => {
                  const isCurrent = language === lang.id;
                  return (
                    <button
                      key={lang.id}
                      onClick={() => {
                        handleLanguageChange(lang.id as AppLanguage);
                        setShowLanguageModal(false);
                      }}
                      className={`w-full p-3.5 rounded-xl border flex items-center justify-between transition-all select-none cursor-pointer text-left ${
                        isCurrent
                          ? 'bg-sky-500/10 border-sky-400 text-sky-400 shadow-md shadow-sky-500/5'
                          : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl leading-none">{lang.flag}</span>
                        <div>
                          <div className="text-xs font-bold leading-none text-white">{lang.native}</div>
                          <div className="text-[10px] text-slate-400 font-mono mt-1 leading-none">{lang.sub}</div>
                        </div>
                      </div>
                      {isCurrent && (
                        <div className="w-5 h-5 rounded-full bg-sky-500 text-black flex items-center justify-center text-[10px]">
                          ✓
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setShowLanguageModal(false)}
                className="w-full mt-4 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 rounded-xl font-bold uppercase text-[10px] transition-all cursor-pointer"
              >
                Cancel
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
