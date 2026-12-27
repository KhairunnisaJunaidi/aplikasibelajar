import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Flame,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  BookOpen,
} from 'lucide-react';
import { AppRoute, LearningProgress, MathCategoryId } from './types/learning';
import {
  DEFAULT_PROGRESS,
  getDamkarRank,
  loadAuthState,
  loadProgress,
  saveAuthState,
  saveProgress,
} from './utils/storage';
import { LoginScreen } from './components/LoginScreen';
import { MathModule } from './components/MathModule';
import { BahasaModule } from './components/BahasaModule';
import { ProgressPanel } from './components/ProgressPanel';
import { AnimatedFireTruck, SafeAssetImage } from './components/DamkarGraphics';

const MATH_CARD_SRC = '/src/assets/images/damkar_math_card_1798352363646.jpg';
const BAHASA_CARD_SRC = '/src/assets/images/damkar_bahasa_card_1798352362935.jpg';
const AVATAR_SRC = '/src/assets/images/damkar_avatar_khalid_1798352363016.jpg';

const NAV_ITEMS: Array<{ id: AppRoute; label: string }> = [
  { id: 'home', label: 'Beranda' },
  { id: 'math', label: 'Berhitung' },
  { id: 'bahasa', label: 'Bahasa' },
  { id: 'progress', label: 'Prestasi' },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => loadAuthState());
  const [route, setRoute] = useState<AppRoute>('home');
  const [progress, setProgress] = useState<LearningProgress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  function handleLoginSuccess() {
    setIsLoggedIn(true);
    saveAuthState(true);
    setRoute('home');
  }

  function handleLogout() {
    setIsLoggedIn(false);
    saveAuthState(false);
  }

  function toggleSound() {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }

  function handleRecordMathAnswer(
    category: Exclude<MathCategoryId, 'campuran'>,
    correct: boolean
  ) {
    setProgress((prev) => {
      const cat = prev.mathByCategory[category];
      const nextStreak = correct ? prev.currentStreak + 1 : 0;
      return {
        ...prev,
        totalStars: prev.totalStars + (correct ? 1 : 0),
        flamesExtinguished: prev.flamesExtinguished + (correct ? 1 : 0),
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        mathByCategory: {
          ...prev.mathByCategory,
          [category]: {
            ...cat,
            answered: cat.answered + 1,
            correct: cat.correct + (correct ? 1 : 0),
          },
        },
      };
    });
  }

  function handleCompleteMathRound(category: Exclude<MathCategoryId, 'campuran'>) {
    setProgress((prev) => {
      const cat = prev.mathByCategory[category];
      return {
        ...prev,
        mathByCategory: {
          ...prev.mathByCategory,
          [category]: {
            ...cat,
            roundsCompleted: cat.roundsCompleted + 1,
          },
        },
      };
    });
  }

  function handleRecordBahasa(questionId: number, correct: boolean) {
    setProgress((prev) => {
      const alreadyCorrect = prev.bahasaAnswered[questionId] === 'correct';
      const nextStreak = correct ? prev.currentStreak + 1 : 0;
      const shouldReward = correct && !alreadyCorrect;
      return {
        ...prev,
        totalStars: prev.totalStars + (shouldReward ? 1 : 0),
        flamesExtinguished: prev.flamesExtinguished + (shouldReward ? 1 : 0),
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        bahasaAnswered: {
          ...prev.bahasaAnswered,
          [questionId]: correct
            ? 'correct'
            : alreadyCorrect
            ? 'correct'
            : 'wrong',
        },
      };
    });
  }

  function handleRecordSubjectFill(fillId: string, correct: boolean) {
    setProgress((prev) => {
      const alreadyDone = Boolean(prev.subjectFillCompleted[fillId]);
      const nextStreak = correct ? prev.currentStreak + 1 : 0;
      const shouldReward = correct && !alreadyDone;
      return {
        ...prev,
        totalStars: prev.totalStars + (shouldReward ? 1 : 0),
        flamesExtinguished: prev.flamesExtinguished + (shouldReward ? 1 : 0),
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        subjectFillCompleted: {
          ...prev.subjectFillCompleted,
          [fillId]: alreadyDone || correct,
        },
      };
    });
  }

  function handleResetProgress() {
    setProgress({
      ...structuredClone(DEFAULT_PROGRESS),
      soundEnabled: progress.soundEnabled,
    });
  }

  if (!isLoggedIn) {
    return (
      <LoginScreen
        onSuccess={handleLoginSuccess}
        soundEnabled={progress.soundEnabled}
      />
    );
  }

  const rank = getDamkarRank(progress.flamesExtinguished);
  const bahasaMastered = Object.values(progress.bahasaAnswered).filter(
    (v) => v === 'correct'
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F6] text-neutral-900">
      {/* Subtle rescue stripe accent */}
      <div
        className="h-2 w-full shrink-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #FBBF24 0px, #FBBF24 14px, #B91C1C 14px, #B91C1C 28px)',
        }}
        aria-hidden="true"
      />

      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-red-600 text-white border-b border-red-700/60">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setRoute('home')}
            className="font-display text-lg md:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Akademi Damkar Khalid
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRoute(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    active
                      ? 'text-white border-amber-300'
                      : 'text-red-100 border-transparent hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-red-800 hover:bg-red-900 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Keluar
          </button>
        </div>
      </header>

      {/* Mobile navigation strip (inside flow, not sticky, keeps mobile sticky <= 15%) */}
      <nav
        aria-label="Navigasi utama"
        className="md:hidden bg-white border-b border-red-100 px-4 py-2 flex items-center justify-between gap-1 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const active = route === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setRoute(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-red-600 text-white'
                  : 'text-neutral-700 hover:bg-red-50'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-5 md:px-8 py-8 md:py-10">
        {route === 'home' && (
          <div className="space-y-8">
            {/* Hero Welcome Banner */}
            <section className="rounded-3xl bg-gradient-to-br from-red-600 via-red-600 to-red-800 text-white overflow-hidden">
              <div className="p-6 sm:p-8 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="flex items-start sm:items-center gap-5">
                  <SafeAssetImage
                    src={AVATAR_SRC}
                    alt="Foto karakter Khalid memakai helm pemadam kebakaran merah"
                    fallbackTitle="Khalid"
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-amber-300 shrink-0"
                  />
                  <div>
                    <div className="text-xs font-semibold text-amber-200 mb-1.5">
                      Pangkat: {rank.title} · Pos Belajar Merah
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold leading-tight">
                      Halo, Khalid! Siap Bertugas Hari Ini?
                    </h1>
                    <p className="mt-2 text-sm md:text-base text-red-50/90 max-w-xl leading-relaxed">
                      Pilih latihan berhitung belasan dan puluhan atau selesaikan 100 soal Bahasa Indonesia dengan posisi pilihan jawaban yang bervariasi.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setRoute('math')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Mulai Berhitung
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={toggleSound}
                    aria-label={progress.soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-red-800/80 hover:bg-red-900 border border-red-400/50 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {progress.soundEnabled ? (
                      <>
                        <Volume2 className="w-4 h-4" />
                        Suara Aktif
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-4 h-4" />
                        Suara Mati
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Animated mini fire truck road strip inside hero */}
              <div className="relative h-14 bg-red-900/50 border-t border-red-500/40 overflow-hidden">
                <div
                  className="absolute bottom-2 inset-x-0 h-0.5 opacity-60"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #FBBF24 0px, #FBBF24 28px, transparent 28px, transparent 56px)',
                  }}
                />
                <div className="absolute bottom-1 left-0 animate-truck-drive">
                  <AnimatedFireTruck className="w-24 h-12" />
                </div>
              </div>
            </section>

            {/* Full-width 4-column Progress Summary Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white border border-neutral-200 p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                  Total Bintang
                </div>
                <div className="mt-1.5 text-2xl md:text-3xl font-bold font-mono tabular-nums text-neutral-900">
                  {progress.totalStars}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-neutral-200 p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                  <Flame className="w-4 h-4 text-red-600" />
                  Api Dipadamkan
                </div>
                <div className="mt-1.5 text-2xl md:text-3xl font-bold font-mono tabular-nums text-neutral-900">
                  {progress.flamesExtinguished}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-neutral-200 p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                  <Trophy className="w-4 h-4 text-amber-600" />
                  Beruntun Terbaik
                </div>
                <div className="mt-1.5 text-2xl md:text-3xl font-bold font-mono tabular-nums text-neutral-900">
                  {progress.bestStreak}
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-neutral-200 p-5">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                  <BookOpen className="w-4 h-4 text-sky-600" />
                  Bahasa Dikuasai
                </div>
                <div className="mt-1.5 text-2xl md:text-3xl font-bold font-mono tabular-nums text-neutral-900">
                  {bahasaMastered}/100
                </div>
              </div>
            </section>

            {/* Primary Learning Modules (2 balanced cards) */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Math Card */}
              <button
                type="button"
                onClick={() => setRoute('math')}
                className="group text-left rounded-3xl overflow-hidden bg-white border border-neutral-200 hover:border-red-400 hover:shadow-lg transition-all flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-red-50">
                  <SafeAssetImage
                    src={MATH_CARD_SRC}
                    alt="Ilustrasi animasi mobil damkar menyemprot air untuk belajar berhitung"
                    fallbackTitle="Belajar Berhitung"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="text-xs font-semibold text-red-700 mb-1.5">
                      Materi 1 · Belasan &amp; Puluhan
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-900 group-hover:text-red-700 transition-colors">
                      Belajar Berhitung Damkar
                    </h2>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                      Penjumlahan dan pengurangan belasan serta puluhan lengkap dengan alat bantu balok puluhan-satuan dan cara bersusun.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-neutral-100 text-sm">
                    <span className="text-neutral-500">Pilihan Ganda &amp; Isian Angka</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-red-600">
                      Buka Materi
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </button>

              {/* Bahasa Indonesia Card */}
              <button
                type="button"
                onClick={() => setRoute('bahasa')}
                className="group text-left rounded-3xl overflow-hidden bg-white border border-neutral-200 hover:border-red-400 hover:shadow-lg transition-all flex flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-amber-50">
                  <SafeAssetImage
                    src={BAHASA_CARD_SRC}
                    alt="Ilustrasi petugas damkar cilik membaca buku cerita Bahasa Indonesia"
                    fallbackTitle="Bahasa Indonesia"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="text-xs font-semibold text-red-700 mb-1.5">
                      Materi 2 · 100 Soal + Melengkapi Subjek
                    </div>
                    <h2 className="text-2xl font-bold text-neutral-900 group-hover:text-red-700 transition-colors">
                      Bahasa Indonesia Lengkap
                    </h2>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                      Bagian A sampai E lengkap dengan lima bacaan pendek, sinonim-antonim, tata bahasa, dan latihan melengkapi kata atau subjek.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-neutral-100 text-sm">
                    <span className="text-neutral-500 tabular-nums">
                      {bahasaMastered}/100 dikuasai
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-red-600">
                      Buka Materi
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </button>
            </section>
          </div>
        )}

        {route === 'math' && (
          <MathModule
            progress={progress}
            onRecordAnswer={handleRecordMathAnswer}
            onCompleteRound={handleCompleteMathRound}
            onBackHome={() => setRoute('home')}
          />
        )}

        {route === 'bahasa' && (
          <BahasaModule
            progress={progress}
            onRecordBahasa={handleRecordBahasa}
            onRecordSubjectFill={handleRecordSubjectFill}
            onBackHome={() => setRoute('home')}
          />
        )}

        {route === 'progress' && (
          <ProgressPanel
            progress={progress}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Quiet minimal footer */}
      <footer className="mt-auto border-t border-red-200/60 bg-white">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
          <span>Akademi Damkar Khalid · Semangat belajar setiap hari!</span>
          <button
            type="button"
            onClick={toggleSound}
            className="inline-flex items-center gap-1.5 text-neutral-600 hover:text-red-700 font-medium cursor-pointer"
          >
            {progress.soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            {progress.soundEnabled ? 'Efek suara aktif' : 'Efek suara mati'}
          </button>
        </div>
      </footer>
    </div>
  );
}
