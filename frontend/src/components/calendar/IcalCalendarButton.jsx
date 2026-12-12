import React from 'react';
import { generateCalendarLinks } from '../../utils/calendarLinkUtils';
import { CalendarIcon } from '../common/Icons';

const IcalCalendarButton = ({ event }) => {
  const { ical } = generateCalendarLinks(event);
  return (
    <a
      href={ical}
      download={`${event.title}.ics`}
      title='Download .ics'
      aria-label={`Download calendar file for ${event.title}`}
    >
      <CalendarIcon />
    </a>
  );
};

export default IcalCalendarButton;
