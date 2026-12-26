import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Play, CheckCircle2, BookOpen, HelpCircle, Copy, Award, BookMarked, Sparkles } from 'lucide-react';
import { Lesson, LevelConfig, UserProgress, AppLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { LEVEL_CONFIGS, LESSONS } from '../data/lessons';
import { GLOSSARY_ITEMS } from '../data/glossary';

interface CurriculumProps {
  progress: UserProgress;
  onSelectLesson: (lesson: Lesson) => void;
  language: AppLanguage;
}

export default function Curriculum({ progress, onSelectLesson, language }: CurriculumProps) {
  const { completedLessons } = progress;
  const t = TRANSLATIONS[language];

  const [activeTab, setActiveTab] = useState<'lessons' | 'glossary'>('lessons');
  const [selectedLevel, setSelectedLevel] = useState<LevelConfig | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Filter lessons per Level
  const getLessonsForLevel = (lvlNum: number) => {
    return LESSONS.filter(l => l.level === lvlNum);
  };

  // Get completed counts for level
  const getLevelCompletionStats = (lvlNum: number) => {
    const levelLessons = getLessonsForLevel(lvlNum);
    const completed = levelLessons.filter(l => completedLessons.includes(l.id)).length;
    return { completed, total: levelLessons.length };
  };

  // Copy code utility inside lesson view
  const handleCopyCode = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCodeId(id);
      setTimeout(() => setCopiedCodeId(null), 2500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Tab toggle selector */}
      <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 select-none">
        <button
          onClick={() => {
            setActiveTab('lessons');
            setSelectedLevel(null);
            setSelectedLesson(null);
          }}
          className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase transition-all duration-350 cursor-pointer ${
            activeTab === 'lessons'
              ? 'bg-[#38BDF8] text-black font-black shadow-md'
              : 'text-[#94A3B8] hover:text-white'
          }`}
        >
          {t.lessonsTab}
        </button>
        <button
          onClick={() => {
            setActiveTab('glossary');
            setSelectedLevel(null);
            setSelectedLesson(null);
          }}
          className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase transition-all duration-350 cursor-pointer ${
            activeTab === 'glossary'
              ? 'bg-[#38BDF8] text-black font-black shadow-md'
              : 'text-[#94A3B8] hover:text-white'
          }`}
        >
          {t.glossariesTab}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* VIEW 1: Lessons System Hierarchy */}
        {activeTab === 'lessons' && (
          <motion.div
            key="lessons-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Case A: Master Roadmap list view */}
            {!selectedLevel && !selectedLesson && (
              <div className="space-y-6">
                <div className="bg-[#07111a]/40 border border-white/5 p-4 rounded-2xl">
                  <h3 className="text-sm font-black text-white/90 uppercase tracking-wider font-mono flex items-center gap-2">
                    <BookMarked className="w-4 h-4 text-[#38BDF8]" />
                    {t.curriculumOverview}
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Progress along each level. Pass quizzes to earn XP rewards!
                  </p>
                </div>

                <div className="relative pl-6 before:absolute before:top-4 before:bottom-4 before:left-2 before:w-0.5 before:bg-white/10 space-y-6">
                  {LEVEL_CONFIGS.map((col, idx) => {
                    const stats = getLevelCompletionStats(col.level);
                    const pct = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
                    const isLevelCompleted = stats.completed === stats.total && stats.total > 0;

                    return (
                      <motion.div
                        key={col.level}
                        onClick={() => setSelectedLevel(col)}
                        whileHover={{ scale: 1.01 }}
                        className="relative bg-gradient-to-br from-[#07111a] to-[#010203] border border-white/10 hover:border-[#38BDF8]/40 p-5 rounded-2xl shadow-xl shadow-black/40 cursor-pointer group transition-all"
                      >
                        {/* Timeline Bullet counter Node */}
                        <div className="absolute -left-[29px] top-6 w-5 h-5 rounded-full bg-slate-900 border-2 border-white/10 group-hover:border-[#38BDF8] transition-colors flex items-center justify-center">
                          <div className={`w-2 h-2 rounded-full ${isLevelCompleted ? 'bg-emerald-400' : 'bg-[#38BDF8] animate-pulse'}`} />
                        </div>

                        <div className="flex justify-between items-start gap-4">
                          <div className="space-y-2">
                            <span className="text-[10px] tracking-widest uppercase font-mono font-black text-[#38BDF8] bg-sky-500/10 px-2 py-0.5 rounded">
                              {language === 'ha' ? col.titleHa : language === 'ar' ? col.titleAr : col.title}
                            </span>
                            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mt-1.5 group-hover:text-[#38BDF8] transition-colors">
                              {language === 'ha' ? col.titleHa : language === 'ar' ? col.titleAr : col.title}
                            </h3>
                            <p className="text-xs text-[#94A3B8] line-clamp-2">
                              {language === 'ha' ? col.descHa : language === 'ar' ? col.descAr : col.desc}
                            </p>
                          </div>
                          
                          {/* Circular Level complete stats indicator */}
                          <div className="text-right min-w-[70px]">
                            <div className="text-xs font-mono font-bold text-white">
                              {stats.completed}/{stats.total}
                            </div>
                            <div className="text-[9px] text-[#94A3B8] uppercase font-bold tracking-wider mt-0.5">
                              Completed
                            </div>
                            <div className="mt-2 text-right">
                              <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full ${
                                isLevelCompleted ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-white/5 text-slate-300'
                              }`}>
                                {pct}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Case B: Level curriculum table lessons list */}
            {selectedLevel && !selectedLesson && (
              <div className="space-y-6">
                {/* Header panel */}
                <div className="flex justify-between items-center bg-[#07111a] border border-white/10 p-4 rounded-2xl select-none">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedLevel(null)}
                      className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-white transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                      <h3 className="text-sm font-black text-white">
                        {language === 'ha' ? selectedLevel.titleHa : language === 'ar' ? selectedLevel.titleAr : selectedLevel.title}
                      </h3>
                      <p className="text-[10px] text-[#94A3B8] font-mono leading-none mt-1">
                        {t.allLessonsText}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-black bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20 px-3 py-1 rounded-full shadow-inner">
                    {getLevelCompletionStats(selectedLevel.level).completed} / {getLevelCompletionStats(selectedLevel.level).total}
                  </span>
                </div>

                {/* Lessons mapping scroll grid */}
                <div className="grid grid-cols-1 gap-3">
                  {getLessonsForLevel(selectedLevel.level).map((lesson, index) => {
                    const isCompleted = completedLessons.includes(lesson.id);

                    return (
                      <motion.div
                        key={lesson.id}
                        onClick={() => setSelectedLesson(lesson)}
                        whileHover={{ scale: 1.01 }}
                        className={`p-4 rounded-xl border flex justify-between items-center cursor-pointer transition-all ${
                          isCompleted
                            ? 'bg-emerald-950/10 border-emerald-500/30'
                            : 'bg-[#07111a]/70 hover:bg-[#07111a] border-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-black border ${
                            isCompleted
                              ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_8px_rgba(34,197,94,0.3)]'
                              : 'bg-black/40 border-white/10 text-slate-400'
                          }`}>
                            {isCompleted ? '✓' : index + 1}
                          </div>
                          <div>
                            <h4 className={`text-sm ${isCompleted ? 'text-emerald-400 font-bold' : 'text-slate-100 font-medium'}`}>
                              {language === 'ha' ? lesson.titleHa : language === 'ar' ? lesson.titleAr : lesson.title}
                            </h4>
                            <p className="text-[10px] text-[#94A3B8] font-mono leading-none mt-1.5">
                              {lesson.readTime}
                            </p>
                          </div>
                        </div>

                        {isCompleted ? (
                          <div className="text-[10px] font-black uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full font-mono">
                            {t.lessonCompletedBadge}
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/20 flex items-center justify-center text-[#38BDF8] hover:scale-105 transition-all shadow-inner">
                            <Play className="w-4 h-4 fill-[#38BDF8]" />
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Case C: Interactive individual lesson content body screen (The learning panel) */}
            {selectedLesson && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                {/* Header back handle */}
                <div className="flex justify-between items-center bg-[#07111a] border border-white/10 p-4 rounded-2xl select-none">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedLesson(null)}
                      className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-white transition-all cursor-pointer animate-pulse"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                      <h3 className="text-sm font-black text-[#38BDF8]">
                        {language === 'ha' ? selectedLesson.titleHa : language === 'ar' ? selectedLesson.titleAr : selectedLesson.title}
                      </h3>
                      <p className="text-[10px] text-[#94A3B8] font-mono leading-none mt-1">
                        Level {selectedLesson.level} • {selectedLesson.readTime}
                      </p>
                    </div>
                  </div>

                  {completedLessons.includes(selectedLesson.id) && (
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full font-mono">
                      ✓ completed
                    </span>
                  )}
                </div>

                {/* Primary Lesson content pane */}
                <div className="bg-gradient-to-br from-[#07111a] to-[#010203] border border-white/10 rounded-2xl p-6 space-y-6 shadow-2xl">
                  
                  {/* Title heading banner */}
                  <div>
                    <h2 className="text-2xl font-black text-white tracking-tight">
                      {language === 'ha' ? selectedLesson.titleHa : language === 'ar' ? selectedLesson.titleAr : selectedLesson.title}
                    </h2>
                    <div className="w-12 h-1 bg-[#38BDF8] rounded-full mt-3 shadow-[0_0_10px_#38BDF8]" />
                  </div>

                  {/* 1. Simple Explanation column */}
                  <div className="space-y-2 text-[#94A3B8] leading-relaxed text-sm">
                    {/* Format inline marks from text content data */}
                    <p className="text-slate-100 font-medium text-base">
                      {language === 'ha' ? selectedLesson.simpleExplanationHa : language === 'ar' ? selectedLesson.simpleExplanationAr : selectedLesson.simpleExplanation}
                    </p>
                  </div>

                  {/* 2. Real-life analogy container box */}
                  <div className="bg-[#38BDF8]/10 border border-[#38BDF8]/20 rounded-xl p-5 space-y-2.5">
                    <h4 className="text-xs font-bold text-[#38BDF8] uppercase tracking-widest font-mono">
                      ✨ {t.analogyTitle}: <span className="text-white bg-white/10 px-2 py-0.5 rounded text-[10px] font-mono">{language === 'ha' ? selectedLesson.analogy.objectHa : language === 'ar' ? selectedLesson.analogy.objectAr : selectedLesson.analogy.object}</span>
                    </h4>
                    <p className="text-sm text-slate-200 leading-relaxed font-normal">
                      {language === 'ha' ? selectedLesson.analogy.analogyTextHa : language === 'ar' ? selectedLesson.analogy.analogyTextAr : selectedLesson.analogy.analogyText}
                    </p>
                  </div>

                  {/* 3. Definitions card components row */}
                  {selectedLesson.keyConcepts && selectedLesson.keyConcepts.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                        💡 {t.keyConceptsTitle}
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                        {selectedLesson.keyConcepts.map((item, idx) => (
                          <div key={idx} className="bg-white/5 border border-white/5 p-4 rounded-xl space-y-1 block">
                            <h5 className="text-xs font-black text-white font-mono">{item.term}</h5>
                            <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                              {language === 'ha' ? item.defHa : language === 'ar' ? item.defAr : item.def}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 4. Copy-able template coding Example box */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex justify-between items-center">
                      <span>💻 {t.exampleTitle}</span>
                      <button
                        onClick={() => handleCopyCode(selectedLesson.exampleCode, selectedLesson.id)}
                        className="text-[10px] text-[#38BDF8] hover:text-white flex items-center gap-1 bg-white/5 px-2 py-1 rounded transition-colors"
                      >
                        {copiedCodeId === selectedLesson.id ? (
                          <span className="text-emerald-400 font-bold">✓ Copied</span>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Example</span>
                          </>
                        )}
                      </button>
                    </h4>

                    <div className="bg-[#010203] border border-white/10 rounded-xl p-4 overflow-x-auto font-mono text-xs">
                      <pre className="text-slate-200">
                        <code>{selectedLesson.exampleCode}</code>
                      </pre>
                    </div>

                    <p className="text-xs text-[#94A3B8] leading-relaxed italic">
                      {language === 'ha' ? selectedLesson.exampleExplanationHa : language === 'ar' ? selectedLesson.exampleExplanationAr : selectedLesson.exampleExplanation}
                    </p>
                  </div>

                  {/* Main Action transition trigger: triggers the auto-graded Quiz overlay */}
                  <div className="pt-6 border-t border-white/5">
                    <button
                      onClick={() => onSelectLesson(selectedLesson)}
                      className="w-full bg-gradient-to-r from-[#00BFFF] to-[#38BDF8] hover:from-[#38BDF8] hover:to-[#00BFFF] text-black font-black uppercase tracking-wider py-4 rounded-xl shadow-lg hover:shadow-[#38BDF8]/20 transition-all select-none cursor-pointer duration-300 flex items-center justify-center gap-2"
                    >
                      <Award className="w-5 h-5" />
                      <span>{t.startQuizBtn} (+10 XP)</span>
                    </button>
                  </div>

                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* VIEW 2: Glossary Definition Cards (Flip cards playground) */}
        {activeTab === 'glossary' && (
          <motion.div
            key="glossary-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="bg-[#07111a]/40 border border-white/5 p-4 rounded-2xl shadow-inner select-none text-center">
              <h3 className="text-sm font-black text-[#38BDF8] uppercase tracking-wider font-mono">
                HTML Definitions Dictionary
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Read definitions for crucial web terms. Touch cards to expand templates!
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {GLOSSARY_ITEMS.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.01 }}
                  className="bg-[#07111a] border border-white/10 hover:border-[#38BDF8]/30 rounded-2xl p-5 shadow-xl transition-all relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 pointer-events-none transition-all">
                    <Sparkles className="w-16 h-16 text-[#38BDF8]" />
                  </div>

                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <h4 className="text-base font-black text-white font-mono flex items-center gap-2">
                        {item.term}
                        {item.pronunciation && (
                          <span className="text-xs font-normal text-[#94A3B8] font-sans">
                            {item.pronunciation}
                          </span>
                        )}
                      </h4>
                      <p className="text-sm text-slate-200 mt-2 leading-relaxed">
                        {language === 'ha' ? item.definitionHa : language === 'ar' ? item.definitionAr : item.definition}
                      </p>
                    </div>
                  </div>

                  {item.example && (
                    <div className="mt-4 bg-[#010203]/70 border border-white/5 rounded-lg px-3.5 py-2 select-all overflow-x-auto font-mono text-[10px] text-[#38BDF8] shadow-inner max-w-fit leading-none">
                      <code>{item.example}</code>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
