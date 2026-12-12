import React from 'react';
import { generateCalendarLinks } from '../../utils/calendarLinkUtils';

const GoogleCalendarButton = ({ event }) => {
  const { google } = generateCalendarLinks(event);
  return (
    <a
      href={google}
      target='_blank'
      rel='noopener noreferrer'
      title='Add to Google Calendar'
      aria-label={`Add ${event.title} to Google Calendar`}
    >
      G
    </a>
  );
};

export default GoogleCalendarButton;
