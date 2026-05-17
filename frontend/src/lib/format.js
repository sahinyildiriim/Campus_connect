const CLUB_ICONS = ['code', 'palette', 'sports_soccer', 'music_note', 'science', 'groups', 'theater_comedy', 'eco'];

export function getClubIcon(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return CLUB_ICONS[Math.abs(hash) % CLUB_ICONS.length];
}

export function formatEventDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatEventTime(timeStr) {
  if (!timeStr) return '';
  const d = new Date(timeStr);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
}

export function formatDateTimeRange(eventDate, eventTime) {
  const date = formatEventDate(eventDate);
  const time = formatEventTime(eventTime);
  return time ? `${date} • ${time}` : date;
}
