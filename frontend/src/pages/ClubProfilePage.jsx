import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import { ErrorState, LoadingState } from '../components/PageState';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

export default function ClubProfilePage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // States for Follow/Unfollow modal
  const [isFollowConfirmOpen, setIsFollowConfirmOpen] = useState(false);
  const [isUnfollowConfirmOpen, setIsUnfollowConfirmOpen] = useState(false);
  const [isFollowed, setIsFollowed] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getClub(id);
      setClub(data);

      if (user?.id) {
        const profile = await api.getUserProfile(user.id);
        const followed = profile.followedClubs?.some(fc => fc.club?.id === parseInt(id));
        setIsFollowed(!!followed);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id, user?.id]);

  const handleFollow = async () => {
    try {
      if (!user) return alert("Önce giriş yapmalısınız.");
      await api.followClub(id, user.id);
      setIsFollowed(true);
      setIsFollowConfirmOpen(false);
    } catch (err) {
      alert("Takip işlemi başarısız: " + err.message);
    }
  };

  const handleUnfollow = async () => {
    try {
      if (!user) return;
      await api.unfollowClub(id, user.id);
      setIsFollowed(false);
      setIsUnfollowConfirmOpen(false);
    } catch (err) {
      alert("Takibi bırakma başarısız: " + err.message);
    }
  };

  const followerCount = (club?._count?.followers ?? 0) - (club?._count?.followers > 0 && isFollowed === false ? 1 : 0) + (isFollowed ? 1 : 0); // basic local prediction
  const events = club?.events ?? [];

  return (
    <div className='bg-background text-on-background antialiased flex flex-col min-h-screen'>
      <Navbar />
      <main className='flex-grow w-full max-w-container-max mx-auto px-lg md:px-gutter pb-xl pt-xl'>
        {/* Geri Dönüş Linki */}
        <Link to='/clubs' className='flex items-center gap-xs text-on-surface-variant hover:text-primary transition-colors mb-lg w-fit'>
          <span className='material-symbols-outlined text-sm'>arrow_back</span>
          <span className='font-label-md'>Kulüpler</span>
        </Link>

        {loading && <LoadingState />}
        {error && <ErrorState message={error} onRetry={load} />}

        {club && !loading && !error && (
          <>
            {/* KULÜP ÜST BİLGİ ALANI - Banner kaldırıldı, beyaz ve temiz tasarım */}
            <div className='bg-surface rounded-2xl p-lg border border-outline-variant shadow-sm mb-xl flex flex-col md:flex-row gap-lg items-center'>
              
              {/* TAM YUVARLAK LOGO ALANI */}
              <div className='w-32 h-32 md:w-40 md:h-40 rounded-full bg-surface p-1 shadow-md border border-outline-variant flex-shrink-0'>
                <div className='w-full h-full rounded-full flex items-center justify-center overflow-hidden bg-white'>
                  {club.imageUrl ? (
                    <img 
                      src={club.imageUrl} 
                      alt={`${club.name} Logo`} 
                      className='w-full h-full object-contain p-2' // Resmin kesilmemesi için contain ve p-2
                    />
                  ) : (
                    <span className='material-symbols-outlined text-outline' style={{ fontSize: '48px' }}>
                      groups
                    </span>
                  )}
                </div>
              </div>

              {/* İSİM, İLETİŞİM VE AKSİYON BUTONU */}
              <div className='flex-grow flex flex-col md:flex-row justify-between w-full gap-md items-center md:items-center'>
                <div className='flex flex-col gap-xs text-center md:text-left'>
                  <h1 className='font-headline-lg text-headline-lg text-on-background font-bold'>
                    {club.name}
                  </h1>
                  {club.contactEmail && (
                    <p className='font-body-md text-on-surface-variant flex items-center gap-2 justify-center md:justify-start'>
                      <span className='material-symbols-outlined text-[18px]'>mail</span>
                      {club.contactEmail}
                    </p>
                  )}
                </div>
                
                {isFollowed ? (
                  <button
                    type='button'
                    onClick={() => setIsUnfollowConfirmOpen(true)}
                    className='bg-green-600 text-white font-label-md py-sm px-xl rounded-xl shadow-md hover:shadow-lg hover:bg-green-700 transition-all flex items-center gap-xs w-full md:w-auto justify-center'
                  >
                    <span className='material-symbols-outlined text-sm'>check_circle</span>
                    Takip Ediyorsun
                  </button>
                ) : (
                  <button
                    type='button'
                    onClick={() => setIsFollowConfirmOpen(true)}
                    className='bg-primary text-on-primary font-label-md py-sm px-xl rounded-xl shadow-sm hover:shadow-md hover:opacity-90 transition-all flex items-center gap-xs w-full md:w-auto justify-center'
                  >
                    <span className='material-symbols-outlined text-sm'>person_add</span>
                    Üye Ol
                  </button>
                )}
              </div>
            </div>

            {/* ALT İÇERİK - 2 Sütunlu Yapı */}
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-xl'>
              
              {/* SOL SÜTUN: Hakkımızda ve Etkinlikler */}
              <div className='lg:col-span-8 flex flex-col gap-xl'>
                <section className='bg-surface rounded-2xl p-lg border border-outline-variant shadow-sm'>
                  <h2 className='font-headline-md text-headline-md text-on-background mb-md'>Hakkımızda</h2>
                  <p className='font-body-md text-on-surface whitespace-pre-wrap leading-relaxed'>
                    {club.description || 'Bu kulüp için henüz açıklama eklenmemiş.'}
                  </p>
                </section>

                <section>
                  <h2 className='font-headline-md text-headline-md text-on-background mb-lg'>Etkinlikler</h2>
                  {events.length === 0 ? (
                    <p className='font-body-md text-on-surface-variant italic'>Bu kulübün henüz etkinliği yok.</p>
                  ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-lg'>
                      {events.map((event) => (
                        <EventCard
                          key={event.id}
                          event={{
                            ...event,
                            club: { id: club.id, name: club.name },
                          }}
                        />
                      ))}
                    </div>
                  )}
                </section>
              </div>

              {/* SAĞ SÜTUN: İstatistikler */}
              <div className='lg:col-span-4'>
                <div className='bg-surface-container-lowest rounded-2xl p-lg border border-outline-variant shadow-sm flex flex-col gap-md sticky top-4'>
                  <h3 className='font-label-md text-on-background uppercase tracking-wider text-xs font-bold'>
                    İstatistikler
                  </h3>
                  <div className='grid grid-cols-2 gap-sm'>
                    <div className='flex flex-col items-center p-sm bg-surface-container-low rounded-xl border border-outline-variant'>
                      <span className='font-headline-md text-primary font-bold'>{followerCount}</span>
                      <span className='font-label-sm text-on-surface-variant'>Takipçi</span>
                    </div>
                    <div className='flex flex-col items-center p-sm bg-surface-container-low rounded-xl border border-outline-variant'>
                      <span className='font-headline-md text-secondary font-bold'>{events.length}</span>
                      <span className='font-label-sm text-on-surface-variant'>Etkinlik</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* --- TAKİP ET MODALI --- */}
        {isFollowConfirmOpen && (
          <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200'>
            <div className='bg-surface-container-lowest w-[90vw] max-w-[420px] rounded-[2rem] p-6 lg:p-8 shadow-2xl border border-outline-variant flex flex-col gap-6 animate-in zoom-in duration-300'>
              
              <div className='flex flex-col items-center text-center gap-3 border-b border-outline-variant pb-5'>
                <div className='w-16 h-16 bg-primary-container text-primary rounded-2xl flex items-center justify-center shadow-inner mb-1'>
                  <span className='material-symbols-outlined text-4xl'>person_add</span>
                </div>
                <h3 className='font-headline-sm text-on-background font-bold text-xl'>Üyelik <ol></ol></h3>
                <p className='font-body-md text-on-surface-variant'>
                  Bu kulübü üye olmak istediğinize emin misiniz? Etkinliklerden anında haberdar olacaksınız.
                </p>
              </div>

              <div className='flex flex-col sm:flex-row gap-3 w-full pt-2'>
                <button
                  onClick={() => setIsFollowConfirmOpen(false)}
                  className='flex-1 py-3 px-4 font-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface rounded-xl transition-colors border border-outline-variant flex items-center justify-center'
                >
                  İptal
                </button>
                <button
                  onClick={handleFollow}
                  className='flex-1 py-3 px-4 bg-primary text-on-primary font-label-lg rounded-xl shadow-md hover:shadow-lg hover:opacity-90 flex items-center justify-center gap-2 transition-all'
                >
                  <span className='material-symbols-outlined text-[1.2rem]'>check_circle</span>
                  Onayla
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- TAKİBİ BIRAK MODALI --- */}
        {isUnfollowConfirmOpen && (
          <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200'>
            <div className='bg-surface-container-lowest w-[90vw] max-w-[420px] rounded-[2rem] p-6 lg:p-8 shadow-2xl border border-outline-variant flex flex-col gap-6 animate-in zoom-in duration-300'>
              
              <div className='flex flex-col items-center text-center gap-3 border-b border-outline-variant pb-5'>
                <div className='w-16 h-16 bg-error-container text-error rounded-2xl flex items-center justify-center shadow-inner mb-1'>
                  <span className='material-symbols-outlined text-4xl'>person_remove</span>
                </div>
                <h3 className='font-headline-sm text-on-background font-bold text-xl'>Takibi Bırak</h3>
                <p className='font-body-md text-on-surface-variant'>
                  Bu kulübü takipten çıkmak istediğinize emin misiniz?
                </p>
              </div>

              <div className='flex flex-col sm:flex-row gap-3 w-full pt-2'>
                <button
                  onClick={() => setIsUnfollowConfirmOpen(false)}
                  className='flex-1 py-3 px-4 font-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface rounded-xl transition-colors border border-outline-variant flex items-center justify-center'
                >
                  Hayır, Vazgeç
                </button>
                <button
                  onClick={handleUnfollow}
                  className='flex-1 py-3 px-4 bg-error text-on-error font-label-lg rounded-xl shadow-md hover:shadow-lg hover:opacity-90 flex items-center justify-center gap-2 transition-all'
                >
                  <span className='material-symbols-outlined text-[1.2rem]'>delete</span>
                  Evet, Bırak
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}