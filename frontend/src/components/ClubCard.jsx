import React from 'react';
import { Link } from 'react-router-dom';

export default function ClubCard({ club }) {
  const followerCount = club._count?.followers ?? 0;
  const eventCount = club._count?.events ?? 0;

  return (
    <article className='bg-surface rounded-[2rem] border border-outline-variant overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col group h-full shadow-sm'>
      {/* Üst Kısım: Sade ve Temiz */}
      <div className='relative h-24 bg-gradient-to-br from-surface-container-low to-surface border-b border-outline-variant/30'>
        {/* Yuvarlak Logo - Banner'ın üzerine taşıyor */}
        <div className='absolute -bottom-10 left-lg w-20 h-20 rounded-full bg-surface p-1 shadow-md border border-outline-variant z-10'>
          <div className='w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden'>
            {club.imageUrl ? (
              <img 
                src={club.imageUrl} 
                alt={club.name} 
                className='w-full h-full object-contain p-1.5'
              />
            ) : (
              <span className='material-symbols-outlined text-outline text-3xl'>groups</span>
            )}
          </div>
        </div>
      </div>

      {/* İçerik Kısmı */}
      <div className='p-lg pt-12 flex flex-col flex-grow'>
        {/* Kulüp Adı */}
        <Link
          to={`/clubs/${club.id}`}
          className='font-headline-sm text-headline-sm text-on-background hover:text-primary transition-colors line-clamp-1 mb-xs font-bold'
        >
          {club.name}
        </Link>

        {/* İstatistik Rozetleri */}
        <div className='flex items-center gap-xs mb-md flex-wrap'>
          <span className='bg-primary-container/30 text-primary font-label-sm px-sm py-1 rounded-full flex items-center gap-1'>
            <span className='material-symbols-outlined text-[14px]'>groups</span>
            {followerCount}
          </span>
          <span className='bg-secondary-container/30 text-secondary font-label-sm px-sm py-1 rounded-full flex items-center gap-1'>
            <span className='material-symbols-outlined text-[14px]'>event</span>
            {eventCount}
          </span>
        </div>

        {/* Açıklama */}
        <p className='font-body-md text-on-surface-variant mb-lg line-clamp-2 leading-relaxed'>
          {club.description || 'Bu topluluk için bir açıklama bulunmuyor.'}
        </p>

        {/* Buton */}
        <div className='mt-auto pt-2'>
          <Link
            to={`/clubs/${club.id}`}
            className='w-full bg-surface-container-high group-hover:bg-primary group-hover:text-on-primary text-on-surface-variant font-label-md py-sm rounded-2xl transition-all duration-300 flex items-center justify-center gap-xs border border-transparent'
          >
            Detayları Gör
            <span className='material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform'>
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}