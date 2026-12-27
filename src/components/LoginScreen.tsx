import { FormEvent, useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck, User, AlertCircle } from 'lucide-react';
import { AnimatedFireTruck, SafeAssetImage } from './DamkarGraphics';
import { playSirenWelcome } from '../utils/sound';

const LOGIN_HERO_SRC = '/src/assets/images/damkar_login_hero_1798352359655.jpg';

interface LoginScreenProps {
  onSuccess: () => void;
  soundEnabled: boolean;
}

export function LoginScreen({ onSuccess, soundEnabled }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [entering, setEntering] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanUser = username.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanUser || !cleanPass) {
      setErrorMsg('Silakan isi nama pengguna dan kata sandi terlebih dahulu.');
      setShakeKey((k) => k + 1);
      return;
    }

    if (cleanUser === 'khalid' && cleanPass === 'umicantik') {
      setErrorMsg('');
      setEntering(true);
      playSirenWelcome(soundEnabled);
      setTimeout(() => {
        onSuccess();
      }, 650);
    } else if (cleanUser !== 'khalid') {
      setErrorMsg('Nama pengguna belum tepat. Pastikan ejaan nama sudah benar ya!');
      setShakeKey((k) => k + 1);
    } else {
      setErrorMsg('Kata sandi belum tepat. Coba periksa kembali huruf-hurufnya ya!');
      setShakeKey((k) => k + 1);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-red-700 via-red-600 to-red-800 flex flex-col">
      {/* Subtle diagonal rescue stripe band along top */}
      <div
        className="h-2.5 w-full shrink-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #FBBF24 0px, #FBBF24 14px, #7F1D1D 14px, #7F1D1D 28px)',
        }}
        aria-hidden="true"
      />

      {/* Main split showcase */}
      <main className="flex-1 flex items-center justify-center px-5 py-8 md:px-10 md:py-12 pb-32">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-3xl overflow-hidden bg-white shadow-2xl border border-red-200/60">
          {/* Left Animated Damkar Artwork */}
          <div className="lg:col-span-7 relative flex flex-col bg-red-900">
            <SafeAssetImage
              src={LOGIN_HERO_SRC}
              alt="Mobil pemadam kebakaran merah dan petugas damkar cilik yang ceria"
              fallbackTitle="Akademi Damkar Khalid"
              className="w-full h-64 sm:h-80 lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-red-950/85 via-red-900/25 to-transparent flex flex-col justify-end p-6 md:p-8 text-white">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-400 animate-beacon-amber" />
                <span className="text-xs font-semibold tracking-wide text-amber-200">
                  Pos Belajar Pemadam Kebakaran
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight text-white">
                Akademi Damkar Khalid
              </h1>
              <p className="mt-2 text-sm md:text-base text-red-50/95 max-w-md leading-relaxed">
                Ayo belajar berhitung belasan dan puluhan serta latihan Bahasa Indonesia sambil memadamkan titik api!
              </p>
            </div>
          </div>

          {/* Right Login Form */}
          <div className="lg:col-span-5 p-6 sm:p-8 md:p-10 flex flex-col justify-center bg-[#FFFDFC]">
            <div className="mb-7">
              <h2 className="text-2xl font-bold text-neutral-900">
                Masuk ke Pos Belajar
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600">
                Masukkan nama pengguna dan kata sandi untuk mulai belajar.
              </p>
            </div>

            <form
              key={shakeKey}
              onSubmit={handleSubmit}
              className={`space-y-5 ${errorMsg ? 'animate-shake-soft' : ''}`}
              noValidate
            >
              <div>
                <label
                  htmlFor="damkar-user"
                  className="block text-sm font-semibold text-neutral-800 mb-2"
                >
                  Nama Pengguna
                </label>
                <div className="relative">
                  <User className="w-4.5 h-4.5 text-red-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="damkar-user"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Contoh: khalid"
                    className="w-full rounded-xl border border-neutral-300 bg-white pl-11 pr-4 py-3 text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-500/40 focus:border-red-600 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="damkar-pw"
                  className="block text-sm font-semibold text-neutral-800 mb-2"
                >
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="w-4.5 h-4.5 text-red-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="damkar-pw"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Masukkan kata sandi"
                    className="w-full rounded-xl border border-neutral-300 bg-white pl-11 pr-12 py-3 text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-500/40 focus:border-red-600 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 h-9 w-9 inline-flex items-center justify-center rounded-lg text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-sm text-red-800"
                >
                  <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {entering && (
                <div
                  role="status"
                  className="flex items-center gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-sm font-medium text-emerald-800 animate-celebrate-pop"
                >
                  <ShieldCheck className="w-4.5 h-4.5 shrink-0 text-emerald-600" />
                  <span>Berhasil masuk! Selamat belajar, Khalid.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={entering}
                className="w-full py-3.5 px-6 rounded-xl bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white font-semibold text-base shadow-sm transition-all cursor-pointer disabled:opacity-75 whitespace-nowrap"
              >
                {entering ? 'Membuka Pos...' : 'Masuk Sekarang'}
              </button>
            </form>

            <div className="mt-7 pt-5 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-500">
              <span>Tema Damkar Merah</span>
              <span aria-hidden="true">·</span>
              <span>Berhitung &amp; Bahasa Indonesia</span>
            </div>
          </div>
        </div>
      </main>

      {/* Animated driving fire truck road strip at the bottom */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-24 overflow-hidden">
        {/* Road surface */}
        <div className="absolute bottom-0 inset-x-0 h-8 bg-neutral-900 border-t-4 border-neutral-700">
          <div
            className="absolute top-1/2 -translate-y-1/2 inset-x-0 h-1 opacity-80"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #FBBF24 0px, #FBBF24 36px, transparent 36px, transparent 72px)',
            }}
          />
        </div>
        {/* Driving fire truck */}
        <div className="absolute bottom-3 left-0 animate-truck-drive">
          <AnimatedFireTruck className="w-40 h-20 md:w-44 md:h-22 drop-shadow-lg" />
        </div>
      </div>
    </div>
  );
}
