import React from 'react';

export function LoadingState({ message = 'Yükleniyor...' }) {
  return (
    <div className='flex flex-col items-center justify-center py-3xl gap-md'>
      <span className='material-symbols-outlined text-primary animate-spin text-4xl'>progress_activity</span>
      <p className='font-body-md text-on-surface-variant'>{message}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className='flex flex-col items-center justify-center py-3xl gap-md text-center px-lg'>
      <span className='material-symbols-outlined text-error text-4xl'>error_outline</span>
      <p className='font-body-md text-on-surface-variant max-w-md'>{message}</p>
      {onRetry && (
        <button
          type='button'
          onClick={onRetry}
          className='bg-primary text-on-primary font-label-md px-lg py-sm rounded-xl hover:opacity-90 transition-opacity'
        >
          Tekrar Dene
        </button>
      )}
    </div>
  );
}

export function EmptyState({ message, icon = 'inbox' }) {
  return (
    <div className='flex flex-col items-center justify-center py-3xl gap-sm text-center'>
      <span className='material-symbols-outlined text-outline text-5xl'>{icon}</span>
      <p className='font-body-md text-on-surface-variant'>{message}</p>
    </div>
  );
}
