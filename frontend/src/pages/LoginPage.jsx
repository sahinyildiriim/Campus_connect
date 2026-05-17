import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/home');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex items-center justify-center p-md md:p-lg relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-primary-fixed opacity-30 blur-[100px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-secondary-fixed opacity-30 blur-[80px]" />
      </div>

      <div className="w-full max-w-[448px] bg-surface-container-lowest rounded-[24px] border border-outline-variant/30 shadow-[0_2px_4px_rgba(0,0,0,0.05)] p-xl md:p-[40px] z-10 flex flex-col gap-xl relative transition-shadow hover:shadow-[0_10px_15px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col items-center text-center gap-sm">
          <div className="w-[64px] h-[64px] bg-primary-container rounded-[16px] flex items-center justify-center shadow-sm mb-xs">
            <span className="material-symbols-outlined text-on-primary-container" style={{ fontSize: '32px' }}>school</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg md:font-headline-xl md:text-headline-xl text-primary font-bold">
            CampusConnect
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Öğrenci ağına giriş yapın
          </p>
        </div>

        {error && (
          <p className="bg-error-container text-on-error-container font-body-sm p-sm rounded-xl text-center" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-lg w-full">
          <div className="flex flex-col gap-xs">
            <label className="font-label-md text-label-md text-on-surface" htmlFor="email">Üniversite E-posta</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-outline-variant">mail</span>
              </div>
              <input
                className="w-full bg-surface-container-low border-none rounded-[12px] py-md pl-[44px] pr-md font-body-md text-body-md text-on-surface placeholder-outline focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all outline-none"
                id="email"
                name="email"
                placeholder="ogrenci@univer.edu.tr"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="flex flex-col gap-xs">
            <label className="font-label-md text-label-md text-on-surface" htmlFor="password">Şifre</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-sm flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-outline-variant">lock</span>
              </div>
              <input
                className="w-full bg-surface-container-low border-none rounded-[12px] py-md pl-[44px] pr-md font-body-md text-body-md text-on-surface placeholder-outline focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all outline-none"
                id="password"
                name="password"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button
            className="w-full bg-[#2563EB] hover:bg-on-primary-fixed-variant text-on-primary font-label-md text-label-md py-md rounded-[12px] shadow-sm transition-all active:scale-[0.98] mt-xs disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </button>
        </form>

        <div className="text-center mt-sm">
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Henüz hesabın yok mu?{' '}
            <Link className="font-label-md text-label-md text-primary hover:underline transition-all ml-base" to="/register">
              Kayıt Ol
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
