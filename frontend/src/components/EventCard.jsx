import React from 'react';
import { Link } from 'react-router-dom';
import { formatDateTimeRange } from '../lib/format';

export default function EventCard({ event }) {
  const participantCount = event._count?.participants ?? 0;

  return (
    <article className="bg-surface rounded-2xl border border-outline-variant overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <div className="h-36 bg-surface-container-low relative flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'linear-gradient(135deg, var(--color-primary-container), var(--color-secondary-container))',
          }}
        />
        {event.category?.name && (
          <span className="absolute top-sm left-sm bg-secondary-container/90 text-on-secondary-container px-sm py-xs rounded-full font-label-sm text-label-sm flex items-center gap-xs">
            <span className="material-symbols-outlined text-sm">category</span>
            {event.category.name}
          </span>
        )}
        <span className="material-symbols-outlined text-on-surface-variant text-5xl relative z-10">
          event
        </span>
      </div>
      <div className="p-lg flex flex-col flex-grow gap-sm">
        <Link
          to={`/events/${event.id}`}
          className="font-headline-md text-headline-md text-on-background hover:text-primary transition-colors line-clamp-2"
        >
          {event.title}
        </Link>
        {event.club?.name && (
          <p className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-xs">
            <span className="material-symbols-outlined text-sm">groups</span>
            {event.club.name}
          </p>
        )}
        <p className="font-body-sm text-on-surface-variant flex items-center gap-xs">
          <span className="material-symbols-outlined text-sm text-primary">schedule</span>
          {formatDateTimeRange(event.eventDate, event.eventTime)}
        </p>
        {event.location && (
          <p className="font-body-sm text-on-surface-variant flex items-center gap-xs line-clamp-1">
            <span className="material-symbols-outlined text-sm text-primary">location_on</span>
            {event.location}
          </p>
        )}
        <div className="mt-auto pt-sm flex justify-between items-center">
          <span className="font-label-sm text-on-surface-variant">{participantCount} katılımcı</span>
          <Link
            to={`/events/${event.id}`}
            className="text-primary font-label-md hover:underline flex items-center gap-xs"
          >
            Detay <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
