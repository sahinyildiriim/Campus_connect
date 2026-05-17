import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { formatDateTimeRange } from '../lib/format';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  
  const [profileData, setProfileData] = useState(null);
  const [dataLoading, setDataLoading] = useState(true);

  const loadProfileData = async () => {
    try {
      setDataLoading(true);
      const data = await api.getUserProfile(user.id);
      setProfileData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      loadProfileData();
    }
  }, [user?.id]);

  const joinedEvents = profileData?.participations?.map(p => p.event) || [];
  const joinedClubs = profileData?.followedClubs?.map(f => f.club) || [];

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      if (updateProfile) {
        await updateProfile(formData);
      }
      setMessage({ type: 'success', text: 'Profil başarıyla güncellendi!' });
      setIsEditing(false);
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Güncelleme hatası.' });
    } finally {
      setLoading(false);
    }
  };

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className='bg-background text-on-background min-h-screen flex flex-col'>
      <Navbar />
      <main className='flex-grow max-w-container-md mx-auto w-full px-md py-xl flex flex-col gap-xl'>
        
        {/* Profil Header */}
        <section className='bg-surface-container-lowest p-xl rounded-3xl shadow-sm border border-outline-variant flex flex-col md:flex-row items-center gap-xl'>
          <div className='w-24 h-24 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-3xl font-bold shadow-inner'>
            {initials || '?'}
          </div>
          <div className='flex flex-col items-center md:items-start flex-grow gap-xs'>
            <h1 className='font-headline-lg font-bold text-on-background'>{user?.name}</h1>
            <span className='font-body-lg text-on-surface-variant'>{user?.email}</span>
          </div>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className='bg-secondary-container text-on-secondary-container px-lg py-sm rounded-full font-label-lg hover:shadow-md transition-all flex items-center gap-xs'
          >
            <span className='material-symbols-outlined text-sm'>
              {isEditing ? 'close' : 'edit'}
            </span>
            {isEditing ? 'İptal' : 'Profili Düzenle'}
          </button>
        </section>

        {message && (
          <div className={`p-md rounded-xl font-body-md shadow-sm border ${message.type === 'success' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-red-100 text-red-800 border-red-200'}`}>
            {message.text}
          </div>
        )}

        {/* Profil Düzenleme Formu */}
        {isEditing && (
          <section className='bg-surface-container-low p-lg rounded-2xl shadow-sm border border-outline-variant animate-in fade-in slide-in-from-top-4 duration-300'>
            <h2 className='font-headline-sm font-bold text-on-background mb-lg flex items-center gap-sm'>
              <span className='material-symbols-outlined'>manage_accounts</span>
              Profil Bilgilerini Güncelle
            </h2>
            <form onSubmit={handleSubmit} className='flex flex-col gap-md'>
              <div className='flex flex-col gap-xs'>
                <label className='font-label-sm text-on-surface-variant'>Ad Soyad</label>
                <input 
                  type='text' 
                  name='name' 
                  value={formData.name} 
                  onChange={handleChange} 
                  className='bg-surface p-md rounded-xl border border-outline-variant text-on-surface focus:outline-primary font-body-lg transition-all'
                  required
                />
              </div>
              <div className='flex flex-col gap-xs'>
                <label className='font-label-sm text-on-surface-variant'>E-posta</label>
                <input 
                  type='email' 
                  name='email' 
                  value={formData.email} 
                  onChange={handleChange} 
                  className='bg-surface p-md rounded-xl border border-outline-variant text-on-surface focus:outline-primary font-body-lg transition-all'
                  required
                />
              </div>
              <button 
                type='submit' 
                disabled={loading}
                className='mt-sm bg-primary text-on-primary py-md rounded-xl font-label-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed'
              >
                {loading ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
              </button>
            </form>
          </section>
        )}

        {/* Listeler (Etkinlikler & Kulüpler) */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-xl'>
          
          {/* Katıldığım Etkinlikler */}
          <section className='bg-surface-container-lowest p-lg rounded-2xl shadow-sm border border-outline-variant flex flex-col gap-md'>
            <h2 className='font-headline-sm font-bold text-on-background border-b border-outline-variant pb-sm flex items-center gap-sm'>
              <span className='material-symbols-outlined text-primary text-lg'>event_available</span>
              Yaklaşan Etkinliklerim
            </h2>
            {dataLoading ? (
              <p className='text-on-surface-variant font-body-md py-md text-center bg-surface-container-low rounded-xl'>Yükleniyor...</p>
            ) : joinedEvents.length > 0 ? (
              <ul className='flex flex-col gap-sm'>
                {joinedEvents.map(event => (
                  <li key={event.id} className='p-md bg-surface-container-low rounded-xl border border-outline-variant/50 hover:border-outline-variant transition-colors group'>
                    <Link to={`/events/${event.id}`} className='flex flex-col gap-xs'>
                      <span className='font-label-lg text-on-surface group-hover:text-primary transition-colors'>{event.title}</span>
                      <div className='flex items-center gap-md text-on-surface-variant font-body-sm'>
                        <span className='flex items-center gap-[2px]'><span className='material-symbols-outlined text-[1rem]'>calendar_today</span> {formatDateTimeRange(event.eventDate, event.eventTime)}</span>
                        {event.location && <span className='flex items-center gap-[2px]'><span className='material-symbols-outlined text-[1rem]'>location_on</span> {event.location}</span>}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className='text-on-surface-variant font-body-md py-md text-center bg-surface-container-low rounded-xl'>Henüz bir etkinliğe katılmadın.</p>
            )}
          </section>

          {/* Üyesi Olduğum Kulüpler */}
          <section className='bg-surface-container-lowest p-lg rounded-2xl shadow-sm border border-outline-variant flex flex-col gap-md'>
            <h2 className='font-headline-sm font-bold text-on-background border-b border-outline-variant pb-sm flex items-center gap-sm'>
              <span className='material-symbols-outlined text-primary text-lg'>groups</span>
              Üye Olduğum Kulüpler
            </h2>
            {dataLoading ? (
              <p className='text-on-surface-variant font-body-md py-md text-center bg-surface-container-low rounded-xl'>Yükleniyor...</p>
            ) : joinedClubs.length > 0 ? (
              <ul className='flex flex-col gap-sm'>
                {joinedClubs.map(club => (
                  <li key={club.id} className='p-md bg-surface-container-low rounded-xl border border-outline-variant/50 hover:border-outline-variant transition-colors flex items-center justify-between group'>
                    <Link to={`/clubs/${club.id}`} className='font-label-lg text-on-surface group-hover:text-primary transition-colors'>
                      {club.name}
                    </Link>
                    <span className='font-label-sm px-sm py-xs bg-primary-container text-on-primary-container rounded-lg'>Takipçi</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className='text-on-surface-variant font-body-md py-md text-center bg-surface-container-low rounded-xl'>Henüz bir kulübe üye değilsin.</p>
            )}
          </section>

        </div>
      </main>
    </div>
  );
}