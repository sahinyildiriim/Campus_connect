import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className='sticky top-0 w-full z-50 bg-surface shadow-sm border-b border-outline-variant'>
      <div className='flex justify-between items-center px-lg py-md max-w-container-max mx-auto'>
        <div className='flex items-center gap-xl'>
          <Link to='/home' className='text-headline-md font-headline-md font-bold text-primary'>
            CampusConnect
          </Link>
          <nav className='hidden md:flex items-center gap-lg'>
            <Link to='/events' className='text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md'>
              Etkinlikler
            </Link>
            <Link to='/clubs' className='text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md'>
              Kulüpler
            </Link>
          </nav>
        </div>
        <div className='flex items-center gap-md'>
          {user && (
            <div className='hidden md:flex items-center gap-sm'>
              <Link to='/profile' className='flex items-center gap-sm hover:opacity-80 transition-opacity group cursor-pointer'>
                <div className='w-10 h-10 rounded-full bg-primary-container flex items-center justify-center border border-outline-variant group-hover:border-primary transition-colors'>
                  <span className='font-label-sm text-on-primary-container'>{initials || '?'}</span>
                </div>
                <span className='font-label-md text-on-surface max-w-[120px] truncate group-hover:text-primary transition-colors'>{user.name}</span>
              </Link>
              <button
                type='button'
                onClick={handleLogout}
                className='font-label-sm text-on-surface-variant hover:text-primary transition-colors'
              >
                Çıkış
              </button>
            </div>
          )}

          <button
            className='md:hidden flex items-center justify-center p-2 rounded-full hover:bg-surface-container-low'
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type='button'
          >
            <span className='material-symbols-outlined text-on-surface-variant'>
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className='md:hidden bg-surface-container-lowest border-b border-outline-variant flex flex-col'>
          <Link
            to='/events'
            onClick={() => setMobileMenuOpen(false)}
            className='px-lg py-md text-on-surface-variant hover:bg-surface-container-low font-label-md block'
          >
            Etkinlikler
          </Link>
          <Link
            to='/clubs'
            onClick={() => setMobileMenuOpen(false)}
            className='px-lg py-md text-on-surface-variant hover:bg-surface-container-low font-label-md block border-t border-outline-variant/30'
          >
            Kulüpler
          </Link>
          {user && (
            <button
              type='button'
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className='px-lg py-md text-left text-on-surface-variant hover:bg-surface-container-low font-label-md border-t border-outline-variant/30'
            >
              Çıkış ({user.name})
            </button>
          )}
        </div>
      )}
    </header>
  );
}
