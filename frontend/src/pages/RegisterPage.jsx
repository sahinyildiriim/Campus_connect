import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(name, email, password);
      navigate('/home');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className='bg-background text-on-background min-h-screen flex items-center justify-center p-md md:p-lg relative overflow-hidden'>
      <div className='absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none'>
        <div className='absolute -top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-primary-fixed opacity-30 blur-[100px]' />
        <div className='absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-secondary-fixed opacity-30 blur-[80px]' />
      </div>

      <div className='w-full max-w-[448px] bg-surface-container-lowest rounded-[24px] border border-outline-variant/30 shadow-[0_2px_4px_rgba(0,0,0,0.05)] p-xl md:p-[40px] z-10 flex flex-col gap-xl'>
        <div className='flex flex-col items-center text-center gap-sm'>
          <div className='w-[64px] h-[64px] bg-primary-container rounded-[16px] flex items-center justify-center shadow-sm'>
            <span className='material-symbols-outlined text-on-primary-container' style={{ fontSize: '32px' }}>person_add</span>
          </div>
          <h1 className='font-headline-lg text-headline-lg text-primary font-bold'>Kayıt Ol</h1>
          <p className='font-body-md text-on-surface-variant'>CampusConnect hesabı oluştur</p>
        </div>

        {error && (
          <p className='bg-error-container text-on-error-container font-body-sm p-sm rounded-xl text-center' role='alert'>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className='flex flex-col gap-lg'>
          <div className='flex flex-col gap-xs'>
            <label className='font-label-md text-label-md text-on-surface' htmlFor='name'>Ad Soyad</label>
            <input
              id='name'
              className='w-full bg-surface-container-low rounded-[12px] py-md px-md font-body-md text-on-surface focus:ring-2 focus:ring-primary outline-none'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className='flex flex-col gap-xs'>
            <label className='font-label-md text-label-md text-on-surface' htmlFor='email'>Üniversite E-posta</label>
            <input
              id='email'
              type='email'
              className='w-full bg-surface-container-low rounded-[12px] py-md px-md font-body-md text-on-surface focus:ring-2 focus:ring-primary outline-none'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='ogrenci@univer.edu.tr'
              required
            />
          </div>
          <div className='flex flex-col gap-xs'>
            <label className='font-label-md text-label-md text-on-surface' htmlFor='password'>Şifre</label>
            <input
              id='password'
              type='password'
              className='w-full bg-surface-container-low rounded-[12px] py-md px-md font-body-md text-on-surface focus:ring-2 focus:ring-primary outline-none'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>
          <button
            type='submit'
            disabled={loading}
            className='w-full bg-primary text-on-primary font-label-md py-md rounded-[12px] disabled:opacity-60 transition-opacity'
          >
            {loading ? 'Kaydediliyor...' : 'Hesap Oluştur'}
          </button>
        </form>

        <p className='text-center font-body-sm text-on-surface-variant'>
          Zaten hesabın var mı?{' '}
          <Link to='/login' className='text-primary font-label-md hover:underline'>Giriş Yap</Link>
        </p>
      </div>
    </div>
  );
}
