import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';
import {
  LearningProgress,
  MathAnswerMode,
  MathCategoryId,
  MathQuestion,
  OPTION_LETTERS,
} from '../types/learning';
import { MATH_CATEGORIES, generateMathRound } from '../utils/mathGenerator';
import { AnimatedFireTruck, FlameProgressTrack } from './DamkarGraphics';
import { playCorrectSplash, playMissionComplete, playWrongSoft } from '../utils/sound';

interface MathModuleProps {
  progress: LearningProgress;
  onRecordAnswer: (
    category: Exclude<MathCategoryId, 'campuran'>,
    correct: boolean
  ) => void;
  onCompleteRound: (category: Exclude<MathCategoryId, 'campuran'>) => void;
  onBackHome: () => void;
}

function TensOnesVisual({ value, label }: { value: number; label: string }) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2 text-xs text-neutral-600">
        <span className="font-semibold text-neutral-800">{label}</span>
        <span className="font-mono tabular-nums">
          {tens} puluhan + {ones} satuan
        </span>
      </div>
      <div className="flex flex-wrap items-end gap-2">
        {Array.from({ length: tens }).map((_, i) => (
          <div
            key={`t-${i}`}
            className="h-9 w-5 rounded bg-red-600 text-white text-[10px] font-mono font-bold flex items-center justify-center"
            title="1 puluhan (10)"
          >
            10
          </div>
        ))}
        {ones > 0 && (
          <div className="flex flex-wrap gap-1 max-w-[140px]">
            {Array.from({ length: ones }).map((_, i) => (
              <span
                key={`o-${i}`}
                className="h-4 w-4 rounded-sm bg-amber-400 border border-amber-600/40 inline-block"
                title="1 satuan"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function MathModule({
  progress,
  onRecordAnswer,
  onCompleteRound,
  onBackHome,
}: MathModuleProps) {
  const [selectedCategory, setSelectedCategory] = useState<MathCategoryId | null>(null);
  const [answerMode, setAnswerMode] = useState<MathAnswerMode>('pilihan');
  const [showHelper, setShowHelper] = useState(true);
  const [questions, setQuestions] = useState<MathQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [typedInput, setTypedInput] = useState('');
  const [roundResults, setRoundResults] = useState<boolean[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIdx];
  const hasAnswered = selectedOption !== null;
  const isCurrentCorrect =
    hasAnswered && currentQuestion
      ? selectedOption === currentQuestion.correctIndex
      : false;

  const clearedCount = useMemo(
    () => roundResults.filter(Boolean).length,
    [roundResults]
  );

  function startCategory(cat: MathCategoryId) {
    const generated = generateMathRound(cat, 10);
    setSelectedCategory(cat);
    setQuestions(generated);
    setCurrentIdx(0);
    setSelectedOption(null);
    setTypedInput('');
    setRoundResults([]);
    setIsFinished(false);
  }

  function submitChoice(optionIndex: number) {
    if (!currentQuestion || hasAnswered) return;
    const correct = optionIndex === currentQuestion.correctIndex;
    setSelectedOption(optionIndex);
    setRoundResults((prev) => [...prev, correct]);
    onRecordAnswer(currentQuestion.category, correct);
    if (correct) {
      playCorrectSplash(progress.soundEnabled);
    } else {
      playWrongSoft(progress.soundEnabled);
    }
  }

  function submitTypedAnswer() {
    if (!currentQuestion || hasAnswered || typedInput.trim() === '') return;
    const numeric = Number(typedInput);
    if (Number.isNaN(numeric)) return;

    const matchedIdx = currentQuestion.options.indexOf(numeric);
    const correct = numeric === currentQuestion.answer;
    setSelectedOption(correct ? currentQuestion.correctIndex : matchedIdx === -1 ? -1 : matchedIdx);
    setRoundResults((prev) => [...prev, correct]);
    onRecordAnswer(currentQuestion.category, correct);
    if (correct) {
      playCorrectSplash(progress.soundEnabled);
    } else {
      playWrongSoft(progress.soundEnabled);
    }
  }

  function goNext() {
    if (!currentQuestion) return;
    if (currentIdx + 1 >= questions.length) {
      setIsFinished(true);
      onCompleteRound(currentQuestion.category);
      playMissionComplete(progress.soundEnabled);
      return;
    }
    setCurrentIdx((idx) => idx + 1);
    setSelectedOption(null);
    setTypedInput('');
  }

  // Hub view when no category selected
  if (!selectedCategory) {
    return (
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-red-200/70">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:text-red-800 mb-3 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Beranda
            </button>
            <h1 className="text-3xl md:text-4xl font-bold text-neutral-900">
              Latihan Berhitung Damkar
            </h1>
            <p className="mt-2 text-neutral-600 max-w-2xl">
              Pilih misi penjumlahan atau pengurangan belasan dan puluhan. Setiap jawaban benar akan memadamkan satu titik api!
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-red-100/70 rounded-xl self-start">
            <button
              type="button"
              onClick={() => setAnswerMode('pilihan')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                answerMode === 'pilihan'
                  ? 'bg-white text-red-700 shadow-sm'
                  : 'text-neutral-700 hover:text-neutral-900'
              }`}
            >
              Pilihan Ganda
            </button>
            <button
              type="button"
              onClick={() => setAnswerMode('isian')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                answerMode === 'isian'
                  ? 'bg-white text-red-700 shadow-sm'
                  : 'text-neutral-700 hover:text-neutral-900'
              }`}
            >
              Isian Angka
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MATH_CATEGORIES.map((cat, idx) => {
            const stats =
              cat.id === 'campuran'
                ? null
                : progress.mathByCategory[cat.id];
            const accuracy =
              stats && stats.answered > 0
                ? Math.round((stats.correct / stats.answered) * 100)
                : null;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => startCategory(cat.id)}
                className="group text-left flex flex-col justify-between p-6 rounded-2xl bg-white border border-neutral-200 hover:border-red-400 hover:shadow-md transition-all cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-500 mb-3">
                    <span className="font-mono tabular-nums font-semibold text-red-700">
                      0{idx + 1}. {cat.shortTitle}
                    </span>
                    <span className="font-mono tabular-nums">{cat.example}</span>
                  </div>
                  <h2 className="text-xl font-bold text-neutral-900 group-hover:text-red-700 transition-colors">
                    {cat.title}
                  </h2>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-sm">
                  <span className="text-neutral-500 tabular-nums">
                    {stats
                      ? accuracy !== null
                        ? `${stats.correct} benar · ${accuracy}% tepat`
                        : '10 soal per ronde'
                      : '10 soal acak'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-red-600 group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                    Mulai
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  const categoryMeta = MATH_CATEGORIES.find((c) => c.id === selectedCategory);

  // Finished round summary
  if (isFinished) {
    const scorePct = Math.round((clearedCount / questions.length) * 100);
    return (
      <section className="max-w-2xl mx-auto py-6">
        <div className="rounded-3xl bg-white border border-neutral-200 p-8 md:p-10 text-center animate-celebrate-pop">
          <div className="mx-auto w-36 h-20 mb-4 flex items-center justify-center">
            <AnimatedFireTruck className="w-36 h-20" />
          </div>
          <h1 className="text-3xl font-bold text-neutral-900">
            Misi {categoryMeta?.shortTitle} Selesai!
          </h1>
          <p className="mt-2 text-neutral-600">
            Kerja bagus, Khalid! Kamu berhasil memadamkan{' '}
            <strong className="text-red-700 tabular-nums">
              {clearedCount} dari {questions.length}
            </strong>{' '}
            titik api.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-4 py-5 border-y border-neutral-200">
            <div>
              <div className="text-xs text-neutral-500">Nilai</div>
              <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-red-700">
                {scorePct}
              </div>
            </div>
            <div>
              <div className="text-xs text-neutral-500">Benar</div>
              <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-700">
                {clearedCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-neutral-500">Bintang</div>
              <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-amber-600 inline-flex items-center justify-center gap-1">
                <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                +{clearedCount}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => startCategory(selectedCategory)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Main Lagi (Soal Baru)
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Pilih Misi Lain
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Active quiz two-zone sandbox layout
  const maxDigit = Math.max(currentQuestion.a, currentQuestion.b);
  const tensA = Math.floor(currentQuestion.a / 10);
  const onesA = currentQuestion.a % 10;
  const tensB = Math.floor(currentQuestion.b / 10);
  const onesB = currentQuestion.b % 10;

  return (
    <section className="space-y-6">
      {/* Top mission toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-red-200/70">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:text-red-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Daftar Misi
          </button>
          <span className="text-neutral-300" aria-hidden="true">·</span>
          <span className="text-sm font-semibold text-neutral-900 truncate">
            {categoryMeta?.title}
          </span>
        </div>

        <FlameProgressTrack
          total={questions.length}
          cleared={clearedCount}
          justAnsweredCorrect={isCurrentCorrect}
        />
      </div>

      {/* Main 2-Zone Educational Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Question & Answer Stage (7–8 cols) */}
        <div className="lg:col-span-7 xl:col-span-8 rounded-3xl bg-white border border-neutral-200 p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
            <span className="font-semibold text-red-700 tabular-nums">
              Soal {currentIdx + 1} dari {questions.length}
            </span>
            <button
              type="button"
              onClick={() => setShowHelper((h) => !h)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-red-700 cursor-pointer whitespace-nowrap"
            >
              {showHelper ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showHelper ? 'Sembunyikan Alat Bantu' : 'Tampilkan Alat Bantu'}
            </button>
          </div>

          <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
            {currentQuestion.storyContext}
          </p>

          {/* Big equation display */}
          <div className="rounded-2xl bg-[#FFF6F4] border border-red-100 py-8 px-6 text-center">
            <div className="font-mono text-4xl sm:text-5xl md:text-6xl font-bold text-neutral-900 tabular-nums tracking-tight">
              <span>{currentQuestion.a}</span>
              <span className="mx-3 sm:mx-4 text-red-600">
                {currentQuestion.operator === '+' ? '+' : '−'}
              </span>
              <span>{currentQuestion.b}</span>
              <span className="mx-3 sm:mx-4 text-neutral-400">=</span>
              <span className={hasAnswered ? 'text-sky-700' : 'text-red-600'}>
                {hasAnswered ? currentQuestion.answer : '?'}
              </span>
            </div>
          </div>

          {/* Options or Numpad */}
          {answerMode === 'pilihan' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isRight = idx === currentQuestion.correctIndex;
                let styleClass =
                  'bg-white border-neutral-200 hover:border-red-400 hover:bg-red-50/40 text-neutral-900';

                if (hasAnswered) {
                  if (isRight) {
                    styleClass =
                      'bg-emerald-50 border-emerald-500 text-emerald-950';
                  } else if (isSelected && !isRight) {
                    styleClass =
                      'bg-red-50 border-red-500 text-red-950 animate-shake-soft';
                  } else {
                    styleClass = 'bg-neutral-50 border-neutral-200 text-neutral-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => submitChoice(idx)}
                    className={`flex items-center justify-between gap-3 px-5 py-4 rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default ${styleClass}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-bold text-sm ${
                          hasAnswered && isRight
                            ? 'bg-emerald-600 text-white'
                            : hasAnswered && isSelected && !isRight
                            ? 'bg-red-600 text-white'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="font-mono text-2xl font-bold tabular-nums">
                        {opt}
                      </span>
                    </div>
                    {hasAnswered && isRight && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {hasAnswered && isSelected && !isRight && (
                      <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4 max-w-sm mx-auto">
              <div className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  disabled={hasAnswered}
                  value={typedInput}
                  onChange={(e) =>
                    setTypedInput(e.target.value.replace(/\D/g, '').slice(0, 3))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') submitTypedAnswer();
                  }}
                  placeholder="Ketik jawaban..."
                  className="flex-1 text-center font-mono text-3xl font-bold tabular-nums rounded-2xl border-2 border-neutral-300 focus:border-red-600 focus:outline-none py-3 px-4 bg-white"
                />
                <button
                  type="button"
                  disabled={hasAnswered || typedInput === ''}
                  onClick={submitTypedAnswer}
                  className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold cursor-pointer whitespace-nowrap"
                >
                  Cek
                </button>
              </div>
              {!hasAnswered && (
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'Hapus', 0, 'OK'].map((key) => (
                    <button
                      key={String(key)}
                      type="button"
                      onClick={() => {
                        if (key === 'Hapus') {
                          setTypedInput((v) => v.slice(0, -1));
                        } else if (key === 'OK') {
                          submitTypedAnswer();
                        } else {
                          setTypedInput((v) => (v + key).slice(0, 3));
                        }
                      }}
                      className={`py-3 rounded-xl font-mono text-lg font-semibold transition-colors cursor-pointer ${
                        key === 'OK'
                          ? 'bg-red-600 text-white hover:bg-red-700'
                          : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200'
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Instant Feedback + Next */}
          {hasAnswered && (
            <div
              className={`rounded-2xl p-5 border animate-celebrate-pop space-y-3 ${
                isCurrentCorrect
                  ? 'bg-sky-50 border-sky-200 text-sky-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2 font-bold text-base">
                  {isCurrentCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-sky-600" />
                      <span>Hebat! Satu titik api berhasil dipadamkan.</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-amber-700" />
                      <span>
                        Belum tepat. Jawaban benar adalah{' '}
                        <strong className="font-mono tabular-nums">
                          {currentQuestion.answer}
                        </strong>
                        .
                      </span>
                    </>
                  )}
                </div>
              </div>
              <p className="text-sm leading-relaxed opacity-90">
                {currentQuestion.explanation}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {currentIdx + 1 >= questions.length
                    ? 'Lihat Hasil Misi'
                    : 'Soal Berikutnya'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Zone: Visual Counting Helper (Puluhan | Satuan) */}
        {showHelper && (
          <aside className="lg:col-span-5 xl:col-span-4 rounded-3xl bg-white border border-neutral-200 p-6 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-neutral-900">
                Alat Bantu Hitung
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Balok merah bernilai 10 (puluhan) dan kotak kuning bernilai 1 (satuan).
              </p>
            </div>

            {/* Vertical column arithmetic */}
            <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-5">
              <div className="grid grid-cols-3 text-center text-xs font-medium text-neutral-500 mb-2">
                <span />
                <span>Puluhan</span>
                <span>Satuan</span>
              </div>
              <div className="grid grid-cols-3 items-center text-center font-mono text-2xl font-bold tabular-nums text-neutral-900">
                <span />
                <span className="text-red-700">{tensA > 0 ? tensA : ''}</span>
                <span className="text-amber-600">{onesA}</span>
              </div>
              <div className="grid grid-cols-3 items-center text-center font-mono text-2xl font-bold tabular-nums text-neutral-900 mt-1">
                <span className="text-red-600">
                  {currentQuestion.operator === '+' ? '+' : '−'}
                </span>
                <span className="text-red-700">{tensB > 0 ? tensB : ''}</span>
                <span className="text-amber-600">{onesB}</span>
              </div>
              <div className="my-2 border-t-2 border-neutral-800" />
              <div className="grid grid-cols-3 items-center text-center font-mono text-2xl font-bold tabular-nums">
                <span />
                <span className={hasAnswered ? 'text-sky-700' : 'text-neutral-300'}>
                  {hasAnswered
                    ? Math.floor(currentQuestion.answer / 10) || ''
                    : '?'}
                </span>
                <span className={hasAnswered ? 'text-sky-700' : 'text-neutral-300'}>
                  {hasAnswered ? currentQuestion.answer % 10 : '?'}
                </span>
              </div>
            </div>

            {/* Visual blocks breakdown */}
            <div className="space-y-4">
              <TensOnesVisual value={currentQuestion.a} label={`Angka pertama (${currentQuestion.a})`} />
              <div className="border-t border-neutral-100 pt-4">
                <TensOnesVisual
                  value={currentQuestion.b}
                  label={`${currentQuestion.operator === '+' ? 'Ditambah' : 'Dikurangi'} (${currentQuestion.b})`}
                />
              </div>
              {hasAnswered && maxDigit < 100 && (
                <div className="border-t border-neutral-100 pt-4 animate-celebrate-pop">
                  <TensOnesVisual
                    value={currentQuestion.answer}
                    label={`Hasil akhir (${currentQuestion.answer})`}
                  />
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
