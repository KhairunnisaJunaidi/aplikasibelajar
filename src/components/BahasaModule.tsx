import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Shuffle,
  Star,
  XCircle,
  RotateCcw,
} from 'lucide-react';
import {
  BAHASA_QUESTIONS,
  BAHASA_SECTIONS,
  READING_PASSAGES,
  SUBJECT_FILL_ITEMS,
  shuffleBahasaOptions,
} from '../data/bahasaQuestions';
import {
  BahasaQuestion,
  BahasaSectionId,
  LearningProgress,
  OPTION_LETTERS,
} from '../types/learning';
import { AnimatedFireTruck, FlameProgressTrack } from './DamkarGraphics';
import { playCorrectSplash, playMissionComplete, playWrongSoft } from '../utils/sound';

type ActiveMode =
  | { kind: 'hub' }
  | { kind: 'quiz'; title: string; questions: BahasaQuestion[]; shuffleChoices: boolean }
  | { kind: 'fill' };

interface BahasaModuleProps {
  progress: LearningProgress;
  onRecordBahasa: (questionId: number, correct: boolean) => void;
  onRecordSubjectFill: (fillId: string, correct: boolean) => void;
  onBackHome: () => void;
}

export function BahasaModule({
  progress,
  onRecordBahasa,
  onRecordSubjectFill,
  onBackHome,
}: BahasaModuleProps) {
  const [mode, setMode] = useState<ActiveMode>({ kind: 'hub' });
  const [shuffleToggle, setShuffleToggle] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answersMap, setAnswersMap] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  // Fill-in-the-blank state
  const [fillIdx, setFillIdx] = useState(0);
  const [fillSelected, setFillSelected] = useState<number | null>(null);
  const [fillCorrectCount, setFillCorrectCount] = useState(0);
  const [fillDone, setFillDone] = useState(false);

  const totalMastered = useMemo(
    () =>
      Object.values(progress.bahasaAnswered).filter((v) => v === 'correct')
        .length,
    [progress.bahasaAnswered]
  );

  function launchQuiz(title: string, baseList: BahasaQuestion[], randomizeOrder = false) {
    let working = [...baseList];
    if (randomizeOrder) {
      for (let i = working.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [working[i], working[j]] = [working[j], working[i]];
      }
    }
    const prepared = shuffleToggle ? shuffleBahasaOptions(working) : working;
    setMode({ kind: 'quiz', title, questions: prepared, shuffleChoices: shuffleToggle });
    setCurrentIdx(0);
    setAnswersMap({});
    setIsFinished(false);
  }

  function startSection(sectionId: BahasaSectionId) {
    const meta = BAHASA_SECTIONS.find((s) => s.id === sectionId)!;
    const filtered = BAHASA_QUESTIONS.filter((q) => q.section === sectionId);
    launchQuiz(meta.title, filtered, false);
  }

  function startRandomSet(count: number) {
    const shuffled = [...BAHASA_QUESTIONS];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    launchQuiz(`Latihan Acak ${count} Soal`, shuffled.slice(0, count), false);
  }

  function startAll100() {
    launchQuiz('Semua 100 Soal Lengkap', BAHASA_QUESTIONS, false);
  }

  function startFillDrill() {
    setFillIdx(0);
    setFillSelected(null);
    setFillCorrectCount(0);
    setFillDone(false);
    setMode({ kind: 'fill' });
  }

  // ---------------- Hub View ----------------
  if (mode.kind === 'hub') {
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
              Bahasa Indonesia Lengkap
            </h1>
            <p className="mt-2 text-neutral-600 max-w-2xl">
              100 soal pilihan ganda dengan posisi jawaban A, B, C, dan D yang bervariasi, ditambah latihan melengkapi kata dan subjek.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShuffleToggle((s) => !s)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer self-start whitespace-nowrap shrink-0 ${
              shuffleToggle
                ? 'bg-red-600 border-red-600 text-white'
                : 'bg-white border-neutral-300 text-neutral-700 hover:border-red-400'
            }`}
          >
            <Shuffle className="w-4 h-4" />
            {shuffleToggle ? 'Acak Posisi A–D: Aktif' : 'Acak Posisi A–D: Mati'}
          </button>
        </div>

        {/* Quick launch row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 rounded-3xl bg-gradient-to-br from-red-600 to-red-700 text-white p-6 md:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="text-xs font-semibold text-amber-200 mb-2">
                Paket Utama · {totalMastered}/100 dikuasai
              </div>
              <h2 className="text-2xl md:text-3xl font-bold">
                Latihan 100 Soal Pilihan Ganda
              </h2>
              <p className="mt-2 text-sm md:text-base text-red-50/90 max-w-xl">
                Semua soal dari Bagian A sampai Bagian E lengkap dengan teks bacaan dan pembahasan langsung. Posisi jawaban A, B, C, dan D tersebar merata.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={startAll100}
                className="px-5 py-2.5 rounded-xl bg-white text-red-700 hover:bg-amber-50 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Kerjakan Semua (100 Soal)
              </button>
              <button
                type="button"
                onClick={() => startRandomSet(10)}
                className="px-5 py-2.5 rounded-xl bg-red-800/80 hover:bg-red-900 text-white border border-red-400/50 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                10 Soal Acak
              </button>
              <button
                type="button"
                onClick={() => startRandomSet(20)}
                className="px-5 py-2.5 rounded-xl bg-red-800/80 hover:bg-red-900 text-white border border-red-400/50 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                20 Soal Acak
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={startFillDrill}
            className="group text-left rounded-3xl bg-white border border-neutral-200 hover:border-red-400 p-6 md:p-7 flex flex-col justify-between transition-all cursor-pointer"
          >
            <div>
              <div className="text-xs font-semibold text-amber-700 mb-2">
                Latihan Tambahan · 12 Kalimat
              </div>
              <h2 className="text-xl font-bold text-neutral-900 group-hover:text-red-700 transition-colors">
                Melengkapi Kata &amp; Subjek
              </h2>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Lengkapi bagian kosong pada kalimat dengan subjek, kata kerja, kata tanya, atau kata benda yang tepat.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-red-600">
              Mulai Latihan
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </div>

        {/* Section A–E cards */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-neutral-900">
            Pilih per Bagian Materi
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BAHASA_SECTIONS.map((sec) => {
              const secQuestions = BAHASA_QUESTIONS.filter((q) => q.section === sec.id);
              const mastered = secQuestions.filter(
                (q) => progress.bahasaAnswered[q.id] === 'correct'
              ).length;
              const pct = Math.round((mastered / secQuestions.length) * 100);

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => startSection(sec.id)}
                  className="group text-left p-6 rounded-2xl bg-white border border-neutral-200 hover:border-red-400 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                      <span className="font-semibold text-red-700">
                        Soal {sec.range}
                      </span>
                      <span className="font-mono tabular-nums">
                        {secQuestions.length} soal
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900 group-hover:text-red-700 transition-colors">
                      {sec.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                      {sec.description}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2">
                    <div className="h-2 w-full rounded-full bg-red-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-red-600 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-neutral-600">
                      <span className="tabular-nums">
                        {mastered}/{secQuestions.length} benar
                      </span>
                      <span className="font-semibold text-red-600 inline-flex items-center gap-1">
                        Buka
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // ---------------- Fill-in-the-blank Subject & Word Mode ----------------
  if (mode.kind === 'fill') {
    const item = SUBJECT_FILL_ITEMS[fillIdx];
    const answered = fillSelected !== null;
    const isRight = answered && fillSelected === item.correctIndex;

    if (fillDone) {
      return (
        <section className="max-w-2xl mx-auto py-6">
          <div className="rounded-3xl bg-white border border-neutral-200 p-8 md:p-10 text-center animate-celebrate-pop">
            <AnimatedFireTruck className="w-36 h-20 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-neutral-900">
              Latihan Melengkapi Kata Selesai!
            </h1>
            <p className="mt-2 text-neutral-600">
              Kamu menjawab benar{' '}
              <strong className="text-red-700 tabular-nums">
                {fillCorrectCount} dari {SUBJECT_FILL_ITEMS.length}
              </strong>{' '}
              kalimat.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={startFillDrill}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi Latihan
              </button>
              <button
                type="button"
                onClick={() => setMode({ kind: 'hub' })}
                className="px-6 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold cursor-pointer whitespace-nowrap"
              >
                Kembali ke Materi
              </button>
            </div>
          </div>
        </section>
      );
    }

    return (
      <section className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-red-200/70">
          <button
            type="button"
            onClick={() => setMode({ kind: 'hub' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:text-red-800 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Daftar Bahasa
          </button>
          <FlameProgressTrack
            total={SUBJECT_FILL_ITEMS.length}
            cleared={fillCorrectCount}
            justAnsweredCorrect={isRight}
          />
        </div>

        <div className="rounded-3xl bg-white border border-neutral-200 p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-neutral-500">
            <span className="font-semibold text-red-700 tabular-nums">
              Kalimat {fillIdx + 1} dari {SUBJECT_FILL_ITEMS.length}
            </span>
            <span>Melengkapi {item.targetType}</span>
          </div>

          <div className="rounded-2xl bg-[#FFF6F4] border border-red-100 p-6 md:p-8 text-xl md:text-2xl font-medium text-neutral-900 leading-relaxed text-center">
            {item.before && <span>{item.before} </span>}
            <span
              className={`inline-block min-w-[140px] border-b-4 px-3 pb-0.5 mx-1 font-bold ${
                answered
                  ? isRight
                    ? 'border-emerald-500 text-emerald-700'
                    : 'border-amber-500 text-amber-800'
                  : 'border-red-500 text-red-500'
              }`}
            >
              {answered ? item.options[item.correctIndex] : '........'}
            </span>
            {item.after && <span> {item.after}</span>}
          </div>

          <p className="text-sm text-neutral-600 text-center">
            Petunjuk: {item.hint}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {item.options.map((opt, idx) => {
              const selected = fillSelected === idx;
              const right = idx === item.correctIndex;
              let cls =
                'bg-white border-neutral-200 hover:border-red-400 hover:bg-red-50/40 text-neutral-900';
              if (answered) {
                if (right) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                else if (selected) cls = 'bg-red-50 border-red-500 text-red-950 animate-shake-soft';
                else cls = 'bg-neutral-50 border-neutral-200 text-neutral-400';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    const correct = idx === item.correctIndex;
                    setFillSelected(idx);
                    if (correct) {
                      setFillCorrectCount((c) => c + 1);
                      playCorrectSplash(progress.soundEnabled);
                    } else {
                      playWrongSoft(progress.soundEnabled);
                    }
                    onRecordSubjectFill(item.id, correct);
                  }}
                  className={`flex items-center gap-3 px-5 py-4 rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-bold text-sm ${
                      answered && right
                        ? 'bg-emerald-600 text-white'
                        : answered && selected
                        ? 'bg-red-600 text-white'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="font-semibold text-base">{opt}</span>
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={`rounded-2xl p-5 border animate-celebrate-pop space-y-3 ${
                isRight
                  ? 'bg-sky-50 border-sky-200 text-sky-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="font-bold flex items-center gap-2">
                {isRight ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-sky-600" />
                    <span>Betul sekali! Kalimat sudah lengkap.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-amber-700" />
                    <span>Jawaban yang tepat adalah &ldquo;{item.options[item.correctIndex]}&rdquo;.</span>
                  </>
                )}
              </div>
              <p className="text-sm opacity-90">{item.explanation}</p>
              <button
                type="button"
                onClick={() => {
                  if (fillIdx + 1 >= SUBJECT_FILL_ITEMS.length) {
                    setFillDone(true);
                    playMissionComplete(progress.soundEnabled);
                  } else {
                    setFillIdx((i) => i + 1);
                    setFillSelected(null);
                  }
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                {fillIdx + 1 >= SUBJECT_FILL_ITEMS.length
                  ? 'Lihat Hasil'
                  : 'Kalimat Berikutnya'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    );
  }

  // ---------------- Active 100-Question Bank Quiz Mode ----------------
  const questions = mode.questions;
  const currentQ = questions[currentIdx];
  const selectedIdx = answersMap[currentQ.id];
  const hasAnswered = selectedIdx !== undefined;
  const isCurrentCorrect = hasAnswered && selectedIdx === currentQ.correctIndex;
  const passage = currentQ.passageId ? READING_PASSAGES[currentQ.passageId] : null;

  const answeredCount = Object.keys(answersMap).length;
  const sessionCorrectCount = questions.filter(
    (q) => answersMap[q.id] === q.correctIndex
  ).length;

  function chooseOption(idx: number) {
    if (hasAnswered) return;
    const correct = idx === currentQ.correctIndex;
    setAnswersMap((prev) => ({ ...prev, [currentQ.id]: idx }));
    onRecordBahasa(currentQ.id, correct);
    if (correct) {
      playCorrectSplash(progress.soundEnabled);
    } else {
      playWrongSoft(progress.soundEnabled);
    }
  }

  function nextQuestion() {
    if (currentIdx + 1 >= questions.length) {
      setIsFinished(true);
      playMissionComplete(progress.soundEnabled);
      return;
    }
    setCurrentIdx((i) => i + 1);
  }

  if (isFinished) {
    const score = Math.round((sessionCorrectCount / questions.length) * 100);
    return (
      <section className="max-w-2xl mx-auto py-6">
        <div className="rounded-3xl bg-white border border-neutral-200 p-8 md:p-10 text-center animate-celebrate-pop">
          <AnimatedFireTruck className="w-36 h-20 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-neutral-900">
            {mode.title} Selesai!
          </h1>
          <p className="mt-2 text-neutral-600">
            Kamu menjawab benar{' '}
            <strong className="text-red-700 tabular-nums">
              {sessionCorrectCount} dari {questions.length}
            </strong>{' '}
            soal.
          </p>
          <div className="mt-7 grid grid-cols-3 gap-4 py-5 border-y border-neutral-200">
            <div>
              <div className="text-xs text-neutral-500">Nilai</div>
              <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-red-700">
                {score}
              </div>
            </div>
            <div>
              <div className="text-xs text-neutral-500">Benar</div>
              <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-700">
                {sessionCorrectCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-neutral-500">Bintang</div>
              <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-amber-600 inline-flex items-center justify-center gap-1">
                <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                +{sessionCorrectCount}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => launchQuiz(mode.title, questions, true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4" />
              Ulangi &amp; Acak Pilihan
            </button>
            <button
              type="button"
              onClick={() => setMode({ kind: 'hub' })}
              className="px-6 py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold cursor-pointer whitespace-nowrap"
            >
              Pilih Bagian Lain
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-red-200/70">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMode({ kind: 'hub' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:text-red-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Daftar Bahasa
          </button>
          <span className="text-neutral-300" aria-hidden="true">·</span>
          <span className="text-sm font-semibold text-neutral-900 truncate">
            {mode.title}
          </span>
        </div>

        <FlameProgressTrack
          total={questions.length}
          cleared={sessionCorrectCount}
          justAnsweredCorrect={isCurrentCorrect}
        />
      </div>

      {/* Main 2-column layout: Reading/Question + Navigator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Reading passage card for Section C (46–70) */}
          {passage && (
            <div className="rounded-3xl bg-amber-50/80 border border-amber-200 p-6 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-amber-800">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  Bacaan: {passage.title}
                </span>
                <span>{passage.rangeLabel}</span>
              </div>
              <p className="text-base text-neutral-900 leading-relaxed">
                {passage.text}
              </p>
            </div>
          )}

          {/* Question card */}
          <div className="rounded-3xl bg-white border border-neutral-200 p-6 md:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
              <span className="font-semibold text-red-700 tabular-nums">
                Soal No. {currentQ.id} · Bagian {currentQ.section}
              </span>
              <span className="tabular-nums">
                Urutan {currentIdx + 1} / {questions.length}
              </span>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-neutral-900 leading-snug">
              {currentQ.prompt}
            </h2>

            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedIdx === idx;
                const isRight = idx === currentQ.correctIndex;
                let cls =
                  'bg-white border-neutral-200 hover:border-red-400 hover:bg-red-50/40 text-neutral-900';
                if (hasAnswered) {
                  if (isRight) {
                    cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  } else if (isSelected && !isRight) {
                    cls = 'bg-red-50 border-red-500 text-red-950 animate-shake-soft';
                  } else {
                    cls = 'bg-neutral-50 border-neutral-200 text-neutral-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => chooseOption(idx)}
                    className={`w-full flex items-center justify-between gap-3 px-5 py-4 rounded-2xl border-2 text-left transition-all cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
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
                      <span className="text-base font-medium leading-snug">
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

            {hasAnswered && (
              <div
                className={`rounded-2xl p-5 border animate-celebrate-pop space-y-2.5 ${
                  isCurrentCorrect
                    ? 'bg-sky-50 border-sky-200 text-sky-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-base">
                  {isCurrentCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-sky-600" />
                      <span>
                        Benar! Jawabannya {OPTION_LETTERS[currentQ.correctIndex]}.
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-amber-700" />
                      <span>
                        Belum tepat. Yang benar adalah{' '}
                        <strong>
                          {OPTION_LETTERS[currentQ.correctIndex]}.{' '}
                          {currentQ.options[currentQ.correctIndex]}
                        </strong>
                      </span>
                    </>
                  )}
                </div>
                <p className="text-sm opacity-90 leading-relaxed">
                  {currentQ.explanation}
                </p>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 disabled:opacity-40 text-neutral-800 text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                Sebelumnya
              </button>

              <button
                type="button"
                onClick={nextQuestion}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                {currentIdx + 1 >= questions.length
                  ? 'Selesai & Nilai'
                  : hasAnswered
                  ? 'Soal Berikutnya'
                  : 'Lewati Dulu'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Question Number Navigator */}
        <aside className="lg:col-span-4 rounded-3xl bg-white border border-neutral-200 p-5 md:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold text-neutral-900">
              Nomor Soal
            </h3>
            <span className="text-xs text-neutral-500 tabular-nums">
              {answeredCount}/{questions.length} dijawab
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2 max-h-[340px] overflow-y-auto pr-1">
            {questions.map((q, idx) => {
              const ans = answersMap[q.id];
              const isCurrent = idx === currentIdx;
              let btnCls = 'bg-neutral-50 border-neutral-200 text-neutral-700 hover:border-red-300';
              if (ans !== undefined) {
                if (ans === q.correctIndex) {
                  btnCls = 'bg-emerald-100 border-emerald-400 text-emerald-900';
                } else {
                  btnCls = 'bg-red-100 border-red-400 text-red-900';
                }
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-10 rounded-lg border font-mono text-xs font-bold tabular-nums transition-all cursor-pointer ${btnCls} ${
                    isCurrent ? 'ring-2 ring-red-600 ring-offset-1' : ''
                  }`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-neutral-100 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-neutral-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-200 border border-emerald-400" />
              Benar
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-red-200 border border-red-400" />
              Perlu diulang
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-neutral-100 border border-neutral-300" />
              Belum dijawab
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
