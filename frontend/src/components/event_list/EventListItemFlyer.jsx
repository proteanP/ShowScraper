import React, { useState } from 'react';
import { formatEventTime } from '../../utils/dateUtils';

// A flyer tile; shows only events with their own image and drops itself if the image fails.
const EventListItemFlyer = ({ event }) => {
  const [failed, setFailed] = useState(false);
  const img = (event.img || '').trim();
  if (!/^https?:/.test(img) || failed) return null;

  return (
    <figure>
      <a href={event.url || undefined} target='_blank' rel='noopener noreferrer'>
        <img src={img} alt={event.title} loading='lazy' onError={() => setFailed(true)} />
      </a>
      <figcaption><b>{event.source.commonName}</b> {formatEventTime(event.date)}</figcaption>
    </figure>
  );
};

export default EventListItemFlyer;
