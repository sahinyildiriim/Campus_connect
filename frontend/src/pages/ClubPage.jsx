import React, { useEffect, useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import ClubCard from '../components/ClubCard';
import { LoadingState, ErrorState, EmptyState } from '../components/PageState';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';

export default function ClubPage() {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getClubs();
      setClubs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return clubs;
    return clubs.filter(
      (club) =>
        club.name?.toLowerCase().includes(q) ||
        club.description?.toLowerCase().includes(q),
    );
  }, [clubs, search]);

  return (
    <div className='bg-background text-on-background antialiased flex flex-col min-h-screen'>
      <Navbar />
      <main className='flex-grow w-full max-w-container-max mx-auto px-lg md:px-gutter py-xl'>
        <header className='mb-xl'>
          <Link to='/home' className='flex items-center gap-xs text-on-surface-variant hover:text-primary transition-colors mb-md w-fit'>
            <span className='material-symbols-outlined text-sm'>arrow_back</span>
            <span className='font-label-md'>Ana Sayfa</span>
          </Link>
          <h1 className='font-headline-xl text-headline-xl text-on-background mb-sm'>Öğrenci Kulüpleri</h1>
          <p className='font-body-lg text-on-surface-variant max-w-3xl'>
            İlgi alanlarına uygun topluluklara katıl, yeni insanlarla tanış ve üniversite hayatını daha aktif yaşa.
          </p>
        </header>

        <section className='mb-xl bg-surface-container-low p-md rounded-2xl border border-outline-variant shadow-sm'>
          <div className='flex items-center bg-surface rounded-xl border border-outline-variant p-2 w-full md:w-96 focus-within:ring-2 focus-within:ring-primary'>
            <span className='material-symbols-outlined text-on-surface-variant mr-sm ml-xs'>search</span>
            <input
              className='bg-transparent border-none outline-none text-body-md flex-grow'
              placeholder='Kulüp adı ara...'
              type='text'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        {loading && <LoadingState message='Kulüpler yükleniyor...' />}
        {error && <ErrorState message={error} onRetry={load} />}
        {!loading && !error && filtered.length === 0 && (
          <EmptyState message='Henüz kulüp bulunamadı.' icon='groups' />
        )}
        {!loading && !error && filtered.length > 0 && (
          <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg'>
            {filtered.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

