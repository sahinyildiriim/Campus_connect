import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import ClubCard from '../components/ClubCard';
import { Link } from 'react-router-dom';
import { LoadingState, ErrorState } from '../components/PageState';
import { api } from '../lib/api';

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [eventsData, clubsData] = await Promise.all([api.getEvents(), api.getClubs()]);
      setEvents(eventsData.slice(0, 3));
      setClubs(clubsData.slice(0, 3));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className='bg-background text-on-background antialiased flex flex-col min-h-screen'>
      <Navbar />
      <main className='flex-grow w-full max-w-container-max mx-auto px-lg md:px-gutter py-xl'>
        <section className='flex flex-col items-center justify-center text-center py-xl mb-xl bg-surface-container-low rounded-[1.5rem] p-xl shadow-sm border border-outline-variant'>
          <h1 className='font-headline-xl text-headline-xl text-on-background mb-md'>
            Kampüsündeki etkinlikleri keşfet
          </h1>
          <p className='font-body-lg text-body-lg text-on-surface-variant mb-xl max-w-2xl'>
            Akademik, sosyal ve kültürel etkinliklere katıl, üniversite deneyimini zenginleştir.
          </p>
          <Link
            to='/events'
            className='bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label-md px-lg py-sm rounded-[0.5rem] transition-colors inline-flex items-center gap-xs'
          >
            <span className='material-symbols-outlined text-[18px]'>arrow_forward</span>
            Etkinliklere Göz At
          </Link>
        </section>

        {loading && <LoadingState message='İçerik yükleniyor...' />}
        {error && <ErrorState message={error} onRetry={load} />}

        {!loading && !error && (
          <>
            <section className='mb-xl'>
              <div className='flex justify-between items-end mb-lg'>
                <h2 className='font-headline-md text-headline-md text-primary'>Yaklaşan Etkinlikler</h2>
                <Link to='/events' className='text-secondary font-label-md hover:underline'>
                  Tümünü Gör →
                </Link>
              </div>
              {events.length === 0 ? (
                <p className='font-body-md text-on-surface-variant'>Henüz etkinlik yok.</p>
              ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg'>
                  {events.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              )}
            </section>

            <section>
              <div className='flex justify-between items-end mb-lg'>
                <h2 className='font-headline-md text-headline-md text-tertiary'>Öne Çıkan Kulüpler</h2>
                <Link to='/clubs' className='text-secondary font-label-md hover:underline'>
                  Tümünü Gör →
                </Link>
              </div>
              {clubs.length === 0 ? (
                <p className='font-body-md text-on-surface-variant'>Henüz kulüp yok.</p>
              ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg'>
                  {clubs.map((club) => (
                    <ClubCard key={club.id} club={club} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}

