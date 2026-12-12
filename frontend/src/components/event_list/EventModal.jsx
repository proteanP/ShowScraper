import React from 'react';
import moment from 'moment';
import EventPopover from './EventPopover';

// Event details opened from a map marker.
const EventModal = ({ event, isOpen, onClose }) => {
  if (!isOpen || !event) return null;
  return (
    <EventPopover
      venue={event.source.commonName}
      website={event.source.website}
      day={moment(event.date.slice(0, 10)).format('YYYY-MM-DD')}
      events={[event]}
      onClose={onClose}
    />
  );
};

export default EventModal;
