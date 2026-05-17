import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { LoadingState, ErrorState } from '../components/PageState';
import { api } from '../lib/api';
import { formatDateTimeRange, getClubIcon } from '../lib/format';
import { useAuth } from '../context/AuthContext';

export default function EventDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Modal State'i
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isLeaveConfirmOpen, setIsLeaveConfirmOpen] = useState(false);
  const [isJoined, setIsJoined] = useState(false); // Katılım durumu takibi

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getEvent(id);
      setEvent(data);
      
      // Kullanıcı giriş yapmışsa ve backend profilini çekersek katılımlarına bakıp isJoined'i güncelliyoruz
      if (user?.id) {
        const profile = await api.getUserProfile(user.id);
        const joined = profile.participations?.some(p => p.event?.id === parseInt(id));
        setIsJoined(!!joined);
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

  // Katılma İşlemi
  const handleJoinEvent = async () => {
    try {
      if (!user) return alert("Önce giriş yapmalısınız.");
      await api.joinEvent(id, user.id);
      setIsJoined(true);
      setIsConfirmOpen(false);
    } catch (err) {
      alert("Katılım başarısız: " + err.message);
    }
  };

  // Ayrılma İşlemi
  const handleLeaveEvent = async () => {
    try {
      if (!user) return;
      await api.leaveEvent(id, user.id);
      setIsJoined(false);
      setIsLeaveConfirmOpen(false);
    } catch (err) {
      alert("Ayrılma başarısız: " + err.message);
    }
  };

  const participantCount = (event?._count?.participants ?? 0) - (event?._count?.participants > 0 && isJoined === false ? 1 : 0); // Bu basit bir tahmin, sayıyı her halükarda backendden tazelemek en iyisidir ama localde hissettirir.


  return (
    <div className='bg-background text-on-background antialiased flex flex-col min-h-screen'>
      <Navbar />
      <main className='flex-grow w-full max-w-container-max mx-auto px-md md:px-lg py-xl flex flex-col gap-2xl'>
        
        {/* Breadcrumb */}
        <div className='flex items-center gap-sm text-on-surface-variant flex-wrap'>
          <Link to='/events' className='flex items-center gap-xs hover:text-primary transition-colors'>
            <span className='material-symbols-outlined text-sm'>arrow_back</span>
            <span className='font-label-md'>Etkinlikler</span>
          </Link>
          {event && (
            <>
              <span className='material-symbols-outlined text-sm'>chevron_right</span>
              <span className='font-label-md text-on-surface'>{event.title}</span>
            </>
          )}
        </div>

        {loading && <LoadingState />}
        {error && <ErrorState message={error} onRetry={load} />}

        {event && !loading && !error && (
          <>
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-lg'>
              {/* Etkinlik Görsel Alanı */}
              <div className='lg:col-span-8 rounded-2xl overflow-hidden shadow-sm border border-outline-variant relative h-[320px] md:h-[400px] bg-surface-container-low flex items-center justify-center'>
                <div
                  className='absolute inset-0 opacity-40'
                  style={{ background: 'linear-gradient(135deg, var(--color-primary-container), var(--color-tertiary-container))' }}
                />
                {event.category?.name && (
                  <div className='absolute top-md left-md bg-secondary-container/90 text-on-secondary-container px-sm py-xs rounded-full font-label-sm flex items-center gap-xs z-10 shadow-sm'>
                    <span className='material-symbols-outlined text-sm'>category</span>
                    {event.category.name}
                  </div>
                )}
                <span className='material-symbols-outlined text-8xl text-on-surface-variant relative z-10'>event</span>
              </div>

              {/* Hızlı Bilgi Kartı */}
              <div className='lg:col-span-4'>
                <div className='bg-surface-container-lowest rounded-2xl p-lg shadow-sm border border-outline-variant flex flex-col gap-lg h-full'>
                  <div className='flex flex-col gap-md'>
                    <h1 className='font-headline-lg text-headline-lg text-on-background font-bold leading-tight'>{event.title}</h1>
                    {event.club && (
                      <Link
                        to={`/clubs/${event.club.id}`}
                        className='flex items-center gap-sm text-on-surface-variant hover:text-primary transition-colors'
                      >
                        <div className='w-8 h-8 rounded-full bg-primary-container flex items-center justify-center'>
                          <span className='material-symbols-outlined text-on-primary-container text-sm'>
                            {getClubIcon(event.club.name)}
                          </span>
                        </div>
                        <span className='font-label-md'>{event.club.name}</span>
                      </Link>
                    )}
                  </div>

                  <div className='grid grid-cols-1 gap-md'>
                    <div className='flex items-start gap-sm p-sm bg-surface-container-low rounded-xl'>
                      <span className='material-symbols-outlined text-primary mt-1'>calendar_today</span>
                      <div className='flex flex-col'>
                        <span className='font-label-sm text-on-surface-variant'>Tarih & Saat</span>
                        <span className='font-body-md text-on-surface font-medium'>
                          {formatDateTimeRange(event.eventDate, event.eventTime)}
                        </span>
                      </div>
                    </div>
                    {event.location && (
                      <div className='flex items-start gap-sm p-sm bg-surface-container-low rounded-xl'>
                        <span className='material-symbols-outlined text-primary mt-1'>location_on</span>
                        <div className='flex flex-col'>
                          <span className='font-label-sm text-on-surface-variant'>Konum</span>
                          <span className='font-body-md text-on-surface font-medium'>{event.location}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className='flex flex-col gap-sm pt-sm border-t border-outline-variant mt-auto'>
                    <div className='flex justify-between items-center px-xs'>
                      <span className='font-label-md text-on-surface-variant font-medium'>Toplam Katılımcı</span>
                      <span className='font-headline-sm text-primary font-bold'>{event?._count?.participants !== undefined ? (isJoined ? (event._count.participants + 1) : event._count.participants) : 0}</span>
                    </div>
                    
                    {/* Katıl / Ayrıl Butonu State Kontrolü */}
                    {isJoined ? (
                      <button
                        type='button'
                        onClick={() => setIsLeaveConfirmOpen(true)}
                        className='w-full py-sm px-lg rounded-xl font-label-lg transition-all flex items-center justify-center gap-sm shadow-md bg-green-600 text-white hover:bg-green-700 hover:shadow-lg'
                      >
                        <span className='material-symbols-outlined text-md'>check_circle</span>
                        Etkinliğe Katıldın
                      </button>
                    ) : (
                      <button
                        type='button'
                        onClick={() => setIsConfirmOpen(true)}
                        className='w-full py-sm px-lg rounded-xl font-label-lg transition-all flex items-center justify-center gap-sm shadow-sm bg-primary text-on-primary hover:opacity-90 hover:shadow-md'
                      >
                        <span className='material-symbols-outlined text-md'>how_to_reg</span>
                        Etkinliğe Katıl
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Detaylar ve İletişim */}
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-xl'>
              <div className='lg:col-span-8 bg-surface-container-lowest p-lg rounded-2xl shadow-sm border border-outline-variant'>
                <h2 className='font-headline-md text-headline-md text-on-background border-b border-outline-variant pb-sm mb-md font-bold'>
                  Etkinlik Hakkında
                </h2>
                <div className='font-body-lg text-on-surface-variant whitespace-pre-wrap leading-relaxed'>
                  {event.description || 'Bu etkinlik için henüz açıklama eklenmemiş.'}
                </div>
              </div>

              {event.club?.contactEmail && (
                <div className='lg:col-span-4 flex flex-col gap-md'>
                   <div className='bg-surface-container-low p-lg rounded-2xl border border-outline-variant shadow-sm'>
                    <h3 className='font-label-md text-on-background uppercase tracking-wider text-xs mb-md font-bold'>
                      Düzenleyen Kulüp İletişim
                    </h3>
                    <a
                      href={`mailto:${event.club.contactEmail}`}
                      className='flex items-center gap-sm text-on-surface hover:text-primary font-body-sm bg-surface-container-lowest p-sm rounded-xl border border-outline-variant transition-colors group'
                    >
                      <span className='material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors'>mail</span>
                      {event.club.contactEmail}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* --- ONAY MODALI --- */}
      {isConfirmOpen && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200'>
          <div className='bg-surface-container-lowest w-[90vw] max-w-[420px] rounded-[2rem] p-6 lg:p-8 shadow-2xl border border-outline-variant flex flex-col gap-6 animate-in zoom-in duration-300'>
            
            <div className='flex flex-col items-center text-center gap-3 border-b border-outline-variant pb-5'>
              <div className='w-16 h-16 bg-primary-container text-primary rounded-2xl flex items-center justify-center shadow-inner mb-1'>
                <span className='material-symbols-outlined text-4xl'>auto_awesome</span>
              </div>
              <h3 className='font-headline-sm text-on-background font-bold text-xl'>Etkinliğe Katıl</h3>
              <p className='font-body-md text-on-surface-variant'>
                Harika bir seçim! Bu etkinliğe katılarak yeni deneyimler kazanacaksın.
              </p>
            </div>

            <div className='flex flex-col gap-4 bg-surface-container-low p-5 rounded-2xl border border-outline-variant/60'>
              <div className='flex flex-col gap-1'>
                <span className='font-label-sm text-on-surface-variant'>Etkinlik Adı</span>
                <span className='font-label-md text-on-surface font-bold'>{event?.title}</span>
              </div>
              {event?.club && (
                <div className='flex flex-col gap-1'>
                  <span className='font-label-sm text-on-surface-variant'>Düzenleyen Kulüp</span>
                  <span className='font-label-md text-on-surface'>{event.club.name}</span>
                </div>
              )}
              {event?.eventDate && (
                <div className='flex flex-col gap-1'>
                  <span className='font-label-sm text-on-surface-variant'>Tarih ve Saat</span>
                  <span className='font-label-md text-on-surface'>{formatDateTimeRange(event.eventDate, event.eventTime)}</span>
                </div>
              )}
            </div>

            <div className='flex flex-col sm:flex-row gap-3 w-full pt-2'>
              <button
                onClick={() => setIsConfirmOpen(false)}
                className='flex-1 py-3 px-4 font-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface rounded-xl transition-colors border border-outline-variant flex items-center justify-center'
              >
                Vazgeç
              </button>
              <button
                onClick={handleJoinEvent}
                className='flex-1 py-3 px-4 bg-primary text-on-primary font-label-lg rounded-xl shadow-md hover:shadow-lg hover:opacity-90 flex items-center justify-center gap-2 transition-all'
              >
                <span className='material-symbols-outlined text-[1.2rem]'>check_circle</span>
                Katılımı Onayla
              </button>
            </div>
            
          </div>
        </div>
      )}

      {/* --- AYRILMA MODALI --- */}
      {isLeaveConfirmOpen && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200'>
          <div className='bg-surface-container-lowest w-[90vw] max-w-[420px] rounded-[2rem] p-6 lg:p-8 shadow-2xl border border-outline-variant flex flex-col gap-6 animate-in zoom-in duration-300'>
            
            <div className='flex flex-col items-center text-center gap-3 border-b border-outline-variant pb-5'>
              <div className='w-16 h-16 bg-error-container text-error rounded-2xl flex items-center justify-center shadow-inner mb-1'>
                <span className='material-symbols-outlined text-4xl'>event_busy</span>
              </div>
              <h3 className='font-headline-sm text-on-background font-bold text-xl'>Katılımı İptal Et</h3>
              <p className='font-body-md text-on-surface-variant'>
                Bu etkinlik kaydınızı silmek istediğinizden emin misiniz?
              </p>
            </div>

            <div className='flex flex-col sm:flex-row gap-3 w-full pt-2'>
              <button
                onClick={() => setIsLeaveConfirmOpen(false)}
                className='flex-1 py-3 px-4 font-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface rounded-xl transition-colors border border-outline-variant flex items-center justify-center'
              >
                Hayır, Vazgeç
              </button>
              <button
                onClick={handleLeaveEvent}
                className='flex-1 py-3 px-4 bg-error text-on-error font-label-lg rounded-xl shadow-md hover:shadow-lg hover:opacity-90 flex items-center justify-center gap-2 transition-all'
              >
                <span className='material-symbols-outlined text-[1.2rem]'>delete</span>
                Evet, İptal Et
              </button>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}