import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle, XCircle, ArrowRight, HelpCircle } from 'lucide-react';
import { Lesson, QuizQuestion, AppLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';

interface QuizProps {
  lesson: Lesson;
  language: AppLanguage;
  onQuizComplete: (scorePercentage: number, correctAnswersCount: number, achievementsUnlocked: string[]) => void;
  onClose: () => void;
}

export default function Quiz({ lesson, language, onQuizComplete, onClose }: QuizProps) {
  const t = TRANSLATIONS[language];
  const questions = lesson.quizQuestions;

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const currentQuestion = questions[currentQuestionIdx];

  // User input states
  const [selectedMcOption, setSelectedMcOption] = useState<string | null>(null);
  const [selectedTfOption, setSelectedTfOption] = useState<boolean | null>(null);
  const [fillBlankInput, setFillBlankInput] = useState('');
  
  // Matching question state mapping: { leftItem: selectedRightItem }
  const [matchPairsMap, setMatchPairsMap] = useState<{ [left: string]: string }>({});

  // Quiz submission state
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  // Temporary container of achievements unlocked during this quiz
  const [newlyUnlockedAchievements, setNewlyUnlockedAchievements] = useState<string[]>([]);

  // Shuffle right items once for matching visual variety
  const [shuffledRightItems, setShuffledRightItems] = useState<string[]>([]);

  useEffect(() => {
    if (currentQuestion && currentQuestion.type === 'match-items') {
      const rights = currentQuestion.pairs.map(p => p.right);
      // Simple shuffle
      const shuffled = [...rights].sort(() => Math.random() - 0.5);
      setShuffledRightItems(shuffled);
    }
    // Reset answers checked on question transition
    setIsAnswerChecked(false);
    setSelectedMcOption(null);
    setSelectedTfOption(null);
    setFillBlankInput('');
    setMatchPairsMap({});
  }, [currentQuestionIdx, lesson]);

  if (!currentQuestion) {
    return (
      <div className="p-6 text-center text-white bg-[#07111a] rounded-2xl">
        No quiz questions found for this lesson.
      </div>
    );
  }

  // Handle checking of current question submission
  const handleCheckAnswer = () => {
    let correct = false;

    if (currentQuestion.type === 'multiple-choice') {
      correct = selectedMcOption === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === 'true-false') {
      correct = selectedTfOption === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === 'fill-in-the-blank') {
      const sanitizedInput = fillBlankInput.trim().toLowerCase();
      correct = currentQuestion.correctKeywords.some(
        keyword => sanitizedInput === keyword.trim().toLowerCase()
      );
      if (correct) {
        setNewlyUnlockedAchievements((prev) => [...prev, 'fill_in_master']);
      }
    } else if (currentQuestion.type === 'match-items') {
      // Check if all left elements map to correct right structures
      let allCorrect = true;
      let matchesMadeCount = 0;
      
      currentQuestion.pairs.forEach(pair => {
        const userSelectedRight = matchPairsMap[pair.left];
        if (userSelectedRight) matchesMadeCount++;
        if (userSelectedRight !== pair.right) {
          allCorrect = false;
        }
      });

      // Must attempt and match all elements, and be correct
      correct = allCorrect && matchesMadeCount === currentQuestion.pairs.length;
      if (correct) {
        setNewlyUnlockedAchievements((prev) => [...prev, 'match_maker']);
      }
    }

    setIsAnswerCorrect(correct);
    setIsAnswerChecked(true);

    if (correct) {
      setCorrectCount(prev => prev + 1);
    }
  };

  // Handle stepping forward to next question or ending quiz
  const handleNextStep = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      // Calculate final quiz metrics
      const finalCount = isAnswerCorrect ? correctCount : correctCount; // correctCount is already updated
      const pct = Math.round((finalCount / questions.length) * 100);

      const unlocks: string[] = [...newlyUnlockedAchievements];
      if (pct === 100) {
        unlocks.push('perfect_score');
      }
      unlocks.push('first_step'); // Completes lesson quiz gets first step

      onQuizComplete(pct, finalCount, unlocks);
    }
  };

  return (
    <div className="bg-[#010203] border border-white/10 rounded-2xl overflow-hidden p-5 sm:p-6 shadow-2xl relative">
      {/* Top quiz header */}
      <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-6">
        <div>
          <span className="text-xs font-bold text-[#38BDF8] uppercase tracking-widest font-mono">
            {lesson.title}
          </span>
          <h2 className="text-base sm:text-lg font-black text-white leading-tight">
            {t.questionCount} {currentQuestionIdx + 1} of {questions.length}
          </h2>
        </div>
        <div className="px-3 py-1 bg-yellow-500/15 border border-yellow-500/20 text-yellow-500 rounded-full font-mono text-xs font-bold shadow-inner">
          +10 XP
        </div>
      </div>

      {/* Question Prompt display */}
      <div className="space-y-6">
        <h3 className="text-base sm:text-lg font-medium text-slate-100 leading-relaxed tracking-tight">
          {currentQuestion.prompt}
        </h3>

        {/* Dynamic workspace area depending on question type */}
        <div className="py-2">
          {/* 1. Multiple Choice options list */}
          {currentQuestion.type === 'multiple-choice' && (
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedMcOption === option;
                return (
                  <button
                    key={idx}
                    disabled={isAnswerChecked}
                    onClick={() => setSelectedMcOption(option)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 relative font-medium group text-sm cursor-pointer ${
                      isSelected
                        ? 'bg-sky-500/10 border-[#38BDF8] text-[#38BDF8] shadow-[0_0_15px_rgba(56,189,248,0.1)]'
                        : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                          isSelected
                            ? 'border-[#38BDF8] bg-[#38BDF8]/10'
                            : 'border-[#94A3B8] group-hover:border-white'
                        }`}
                      >
                        {isSelected && (
                          <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#00BFFF] to-[#38BDF8] shadow-[0_0_6px_#38BDF8]" />
                        )}
                      </div>
                      <span className="flex-1">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* 2. True or False binary choices */}
          {currentQuestion.type === 'true-false' && (
            <div className="grid grid-cols-2 gap-4">
              <button
                disabled={isAnswerChecked}
                onClick={() => setSelectedTfOption(true)}
                className={`p-6 rounded-2xl border transition-all text-center flex flex-col items-center justify-center cursor-pointer ${
                  selectedTfOption === true
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(34,197,94,0.1)]'
                    : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
                }`}
              >
                <div className="text-2xl mb-2 select-none">✓</div>
                <span className="text-sm font-black uppercase tracking-wider">True</span>
              </button>

              <button
                disabled={isAnswerChecked}
                onClick={() => setSelectedTfOption(false)}
                className={`p-6 rounded-2xl border transition-all text-center flex flex-col items-center justify-center cursor-pointer ${
                  selectedTfOption === false
                    ? 'bg-rose-500/10 border-rose-500 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.1)]'
                    : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
                }`}
              >
                <div className="text-2xl mb-2 select-none">✗</div>
                <span className="text-sm font-black uppercase tracking-wider">False</span>
              </button>
            </div>
          )}

          {/* 3. Fill in the Blank specialized input */}
          {currentQuestion.type === 'fill-in-the-blank' && (
            <div className="space-y-4 bg-white/5 p-5 rounded-2xl border border-white/5">
              <div className="text-sm text-slate-300 font-medium leading-relaxed">
                {currentQuestion.template.split('<blank>').map((segment, index, arr) => (
                  <span key={index}>
                    {segment}
                    {index < arr.length - 1 && (
                      <input
                        type="text"
                        disabled={isAnswerChecked}
                        value={fillBlankInput}
                        onChange={(e) => setFillBlankInput(e.target.value)}
                        placeholder="..."
                        className="mx-2 bg-black border border-white/10 focus:border-[#38BDF8] text-[#38BDF8] text-center font-mono text-sm uppercase rounded-lg px-3 py-1.5 w-24 sm:w-32 outline-none transition-all focus:ring-1 focus:ring-[#38BDF8]/40 shadow-inner"
                      />
                    )}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 4. Match Items matching rows layout */}
          {currentQuestion.type === 'match-items' && (
            <div className="space-y-4">
              <div className="text-xs text-[#94A3B8] font-semibold uppercase tracking-widest font-mono mb-2">
                Pair each concept left with its match right:
              </div>
              <div className="space-y-3">
                {currentQuestion.pairs.map((pair, idx) => {
                  const currentSelection = matchPairsMap[pair.left] || '';
                  return (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center bg-white/5 border border-white/5 p-3 rounded-xl gap-2 sm:gap-4"
                    >
                      <div className="flex-1 font-mono text-slate-100 text-sm font-bold bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                        {pair.left}
                      </div>
                      <div className="text-[#94A3B8] text-center font-black select-none text-xs">➔</div>
                      <select
                        disabled={isAnswerChecked}
                        value={currentSelection}
                        onChange={(e) => {
                          const val = e.target.value;
                          setMatchPairsMap(prev => ({
                            ...prev,
                            [pair.left]: val
                          }));
                        }}
                        className="bg-black border border-white/10 text-slate-200 text-xs rounded-lg p-2.5 outline-none focus:border-[#38BDF8] sm:min-w-[150px] transition-all"
                      >
                        <option value="">-- Choose Match --</option>
                        {shuffledRightItems.map((opt, oIdx) => (
                          <option key={oIdx} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Answer Status feedback box */}
        {isAnswerChecked && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-4 rounded-xl border flex items-start gap-3 mt-4 ${
              isAnswerCorrect
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
            }`}
          >
            {isAnswerCorrect ? (
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <h4 className="font-bold text-sm">
                {isAnswerCorrect ? t.correctMessage : t.wrongMessage}
              </h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          </motion.div>
        )}

        {/* Primary action trigger bar */}
        <div className="flex gap-4 pt-6 border-t border-white/5">
          {!isAnswerChecked ? (
            <button
              onClick={handleCheckAnswer}
              disabled={
                (currentQuestion.type === 'multiple-choice' && !selectedMcOption) ||
                (currentQuestion.type === 'true-false' && selectedTfOption === null) ||
                (currentQuestion.type === 'fill-in-the-blank' && !fillBlankInput) ||
                (currentQuestion.type === 'match-items' &&
                  Object.keys(matchPairsMap).length < currentQuestion.pairs.length)
              }
              className="flex-1 bg-gradient-to-r from-[#00BFFF] to-[#38BDF8] disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-black font-black uppercase tracking-wider py-4 rounded-xl shadow-lg hover:shadow-[#38BDF8]/20 transition-all select-none cursor-pointer duration-300 flex items-center justify-center gap-2"
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNextStep}
              className="flex-1 bg-[#38BDF8] hover:bg-[#00BFFF] text-black font-black uppercase tracking-wider py-4 rounded-xl shadow-lg transition-all select-none cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>
                {currentQuestionIdx < questions.length - 1
                  ? t.nextQuestionBtn
                  : t.finishLessonBtn}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onClose}
            className="px-5 py-4 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/15 rounded-xl transition-all cursor-pointer font-bold uppercase text-xs"
          >
            Quit
          </button>
        </div>
      </div>
    </div>
  );
}
