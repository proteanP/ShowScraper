import React from 'react';
import { formatEventTime } from '../../utils/dateUtils';
import { generateCalendarLinks } from '../../utils/calendarLinkUtils';
import { CalendarIcon } from '../common/Icons';

// One event inside the popover: title, time, image, notes and links.
const EventDetails = ({ event }) => {
  const time = formatEventTime(event.date);
  const { google, ical } = generateCalendarLinks(event);
  const img = /^https?:/.test((event.img || '').trim()) ? event.img.trim() : '';

  return (
    <div className='ev'>
      <h4>{event.title}</h4>
      {img ? <img src={img} alt='' loading='lazy' onError={(e) => e.currentTarget.remove()} /> : <span />}
      {time && <span className='tm'>{time}</span>}
      {event.details && <p>{event.details}</p>}
      <div className='lk'>
        {event.url && <a href={event.url} target='_blank' rel='noopener noreferrer'>Event page &#8599;</a>}
        <a className='cal' href={google} target='_blank' rel='noopener noreferrer'><CalendarIcon /> Add to calendar</a>
        <a href={ical} download={`${event.title}.ics`}>.ics</a>
      </div>
    </div>
  );
};

export default EventDetails;
