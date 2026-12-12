import React from 'react';
import EventButtons from './EventButtons';
import { formatEventTime } from '../../utils/dateUtils';
import { getEventKey } from '../../utils/eventLocationUtils';

// One row of a day list: time, venue, title, calendar links.
// With onMapFocus (map view) the venue name focuses the event's marker.
const EventListItemText = ({ event, onMapFocus, focusableEventKeys }) => {
  const time = formatEventTime(event.date);
  const canFocusOnMap = Boolean(onMapFocus && focusableEventKeys?.has(getEventKey(event)));
  const venue = event.source.commonName;

  return (
    <li className='r'>
      <span className={`tm${time ? '' : ' no'}`}>{time || '\u2014'}</span>
      {canFocusOnMap ? (
        <button type='button' className='vn' title='Show on map' onClick={() => onMapFocus(event)}>{venue}</button>
      ) : (
        <span className='vn'>{venue}</span>
      )}
      {event.url ? (
        <a className='ti' href={event.url} target='_blank' rel='noopener noreferrer'>{event.title}</a>
      ) : (
        <span className='ti'>{event.title}</span>
      )}
      <EventButtons event={event} />
    </li>
  );
};

export default EventListItemText;
