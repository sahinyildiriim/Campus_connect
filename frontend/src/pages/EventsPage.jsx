import React, { useEffect, useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import { LoadingState, ErrorState, EmptyState } from '../components/PageState';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Tümü');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getEvents();
      setEvents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const categories = useMemo(() => {
    const names = events.map((e) => e.category?.name).filter(Boolean);
    return ['Tümü', ...new Set(names)];
  }, [events]);

  const filtered = useMemo(() => {
    return events.filter((event) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        event.title?.toLowerCase().includes(q) ||
        event.club?.name?.toLowerCase().includes(q) ||
        event.category?.name?.toLowerCase().includes(q) ||
        event.location?.toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === 'Tümü' || event.category?.name === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [events, search, categoryFilter]);

  return (
    <div className='bg-background text-on-background antialiased flex flex-col min-h-screen'>
      <Navbar />
      <main className='flex-grow w-full max-w-container-max mx-auto px-lg md:px-gutter py-xl'>
        <header className='mb-xl'>
          <Link to='/home' className='flex items-center gap-xs text-on-surface-variant hover:text-primary transition-colors mb-md w-fit'>
            <span className='material-symbols-outlined text-sm'>arrow_back</span>
            <span className='font-label-md'>Ana Sayfa</span>
          </Link>
          <h1 className='font-headline-xl text-headline-xl text-on-background mb-sm'>Etkinlikler</h1>
          <p className='font-body-lg text-on-surface-variant max-w-3xl'>
            Kampüsteki tüm etkinlikleri keşfet ve detaylarına göz at.
          </p>
        </header>

        <section className='flex flex-col md:flex-row justify-between items-start md:items-center gap-md mb-xl bg-surface-container-low p-md rounded-2xl border border-outline-variant shadow-sm'>
          <div className='flex items-center bg-surface rounded-xl border border-outline-variant p-2 w-full md:w-96 focus-within:ring-2 focus-within:ring-primary'>
            <span className='material-symbols-outlined text-on-surface-variant mr-sm ml-xs'>search</span>
            <input
              className='bg-transparent border-none outline-none text-body-md flex-grow'
              placeholder='Etkinlik, kulüp veya konum ara...'
              type='text'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className='flex flex-wrap gap-sm'>
            {categories.map((cat) => (
              <button
                key={cat}
                type='button'
                onClick={() => setCategoryFilter(cat)}
                className={
                  categoryFilter === cat
                    ? 'bg-primary-container text-on-primary-container font-label-md px-md py-sm rounded-full border border-primary'
                    : 'bg-surface text-on-surface-variant hover:bg-surface-container-high font-label-md px-md py-sm rounded-full border border-outline-variant'
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {loading && <LoadingState message='Etkinlikler yükleniyor...' />}
        {error && <ErrorState message={error} onRetry={load} />}
        {!loading && !error && filtered.length === 0 && (
          <EmptyState message='Henüz etkinlik bulunamadı.' icon='event_busy' />
        )}
        {!loading && !error && filtered.length > 0 && (
          <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg'>
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
