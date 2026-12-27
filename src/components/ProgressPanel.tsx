import { useState } from 'react';
import { Flame, RotateCcw, Star, Trophy, Award } from 'lucide-react';
import { LearningProgress } from '../types/learning';
import { getDamkarRank } from '../utils/storage';
import { BAHASA_QUESTIONS, BAHASA_SECTIONS, SUBJECT_FILL_ITEMS } from '../data/bahasaQuestions';
import { MATH_CATEGORIES } from '../utils/mathGenerator';
import { SafeAssetImage } from './DamkarGraphics';

const AVATAR_SRC = '/src/assets/images/damkar_avatar_khalid_1798352363016.jpg';

interface ProgressPanelProps {
  progress: LearningProgress;
  onResetProgress: () => void;
}

export function ProgressPanel({ progress, onResetProgress }: ProgressPanelProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const rank = getDamkarRank(progress.flamesExtinguished);
  const rankRange = Math.max(1, rank.maxFlames - rank.minFlames);
  const rankPct = rank.nextTitle
    ? Math.min(100, Math.round(((progress.flamesExtinguished - rank.minFlames) / rankRange) * 100))
    : 100;

  const bahasaCorrectTotal = Object.values(progress.bahasaAnswered).filter(
    (v) => v === 'correct'
  ).length;
  const fillDoneTotal = Object.values(progress.subjectFillCompleted).filter(Boolean).length;

  return (
    <section className="space-y-8">
      {/* Rank Banner */}
      <div className="rounded-3xl bg-white border border-neutral-200 p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6 justify-between">
        <div className="flex items-center gap-5">
          <SafeAssetImage
            src={AVATAR_SRC}
            alt="Avatar Khalid memakai helm pemadam kebakaran merah"
            fallbackTitle="Khalid"
            className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-red-100 shrink-0"
          />
          <div>
            <div className="text-xs font-semibold text-red-700 mb-1">
              Pangkat Saat Ini
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-neutral-900">
              {rank.title}
            </h1>
            {rank.nextTitle ? (
              <p className="text-sm text-neutral-600 mt-1">
                Padamkan <strong className="tabular-nums text-red-700">{rank.maxFlames - progress.flamesExtinguished}</strong> titik api lagi untuk naik ke <strong>{rank.nextTitle}</strong>.
              </p>
            ) : (
              <p className="text-sm text-emerald-700 font-medium mt-1">
                Pangkat tertinggi sudah diraih! Terus jaga semangat belajarmu.
              </p>
            )}
          </div>
        </div>

        <div className="md:w-64 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-neutral-600">
            <span>Progres Pangkat</span>
            <span className="font-mono tabular-nums">{rankPct}%</span>
          </div>
          <div className="h-3 w-full rounded-full bg-red-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-red-600 transition-all duration-300"
              style={{ width: `${rankPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Key metrics strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-neutral-200 p-5">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
            Total Bintang
          </div>
          <div className="mt-2 text-3xl font-bold font-mono tabular-nums text-neutral-900">
            {progress.totalStars}
          </div>
        </div>
        <div className="rounded-2xl bg-white border border-neutral-200 p-5">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
            <Flame className="w-4 h-4 text-red-600" />
            Api Dipadamkan
          </div>
          <div className="mt-2 text-3xl font-bold font-mono tabular-nums text-neutral-900">
            {progress.flamesExtinguished}
          </div>
        </div>
        <div className="rounded-2xl bg-white border border-neutral-200 p-5">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
            <Trophy className="w-4 h-4 text-amber-600" />
            Benar Beruntun
          </div>
          <div className="mt-2 text-3xl font-bold font-mono tabular-nums text-neutral-900">
            {progress.bestStreak}
          </div>
        </div>
        <div className="rounded-2xl bg-white border border-neutral-200 p-5">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
            <Award className="w-4 h-4 text-sky-600" />
            Bahasa Dikuasai
          </div>
          <div className="mt-2 text-3xl font-bold font-mono tabular-nums text-neutral-900">
            {bahasaCorrectTotal}/100
          </div>
        </div>
      </div>

      {/* Breakdown tables side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-neutral-200 p-6 space-y-5">
          <h2 className="text-xl font-bold text-neutral-900">
            Kemajuan Berhitung
          </h2>
          <div className="space-y-4">
            {MATH_CATEGORIES.filter((c) => c.id !== 'campuran').map((cat) => {
              const st = progress.mathByCategory[cat.id as Exclude<typeof cat.id, 'campuran'>];
              const pct = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
              return (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-neutral-800">{cat.title}</span>
                    <span className="font-mono text-xs tabular-nums text-neutral-500">
                      {st.correct}/{st.answered} benar · {pct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-red-600 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-neutral-200 p-6 space-y-5">
          <h2 className="text-xl font-bold text-neutral-900">
            Kemajuan Bahasa Indonesia
          </h2>
          <div className="space-y-4">
            {BAHASA_SECTIONS.map((sec) => {
              const secQs = BAHASA_QUESTIONS.filter((q) => q.section === sec.id);
              const done = secQs.filter((q) => progress.bahasaAnswered[q.id] === 'correct').length;
              const pct = Math.round((done / secQs.length) * 100);
              return (
                <div key={sec.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-neutral-800">{sec.title}</span>
                    <span className="font-mono text-xs tabular-nums text-neutral-500">
                      {done}/{secQs.length} benar · {pct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-600 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-sm text-neutral-600">
              <span>Melengkapi Kata &amp; Subjek</span>
              <span className="font-mono text-xs tabular-nums">
                {fillDoneTotal}/{SUBJECT_FILL_ITEMS.length} selesai
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Inline reset progress control */}
      <div className="rounded-2xl bg-red-50/70 border border-red-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="font-semibold text-sm text-neutral-900">
            Atur Ulang Kemajuan Belajar
          </div>
          <p className="text-xs text-neutral-600 mt-0.5">
            Hapus semua bintang dan nilai jika ingin memulai latihan dari nol.
          </p>
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-red-300 bg-white hover:bg-red-50 text-red-700 text-sm font-semibold cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Data
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              Ya, Hapus Semua
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-xl bg-white border border-neutral-300 text-neutral-700 text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              Batal
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
