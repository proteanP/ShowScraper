import React from 'react';
import moment from 'moment';

import EventListItemText from './EventListItemText';
import EventListItemFlyer from './EventListItemFlyer';
import { groupByRegion } from '../../utils/regionUtils';
import DayGroupTitle from './DayGroupTitle';
import EventStructuredData from '../structured_data/EventStructuredData';

// Renders events (keyed by MM-DD) either as text rows grouped by region, East Bay first,
// or as a flyer wall.
export default function EventListView({
  id,
  events: eventsByDate,
  textOnly,
  hideDayGroupTitle,
  onMapFocus,
  focusableEventKeys,
}) {
  const dayGroups = Object.entries(eventsByDate).map(([date, dateEvents]) => {
    const eventsByRegion = groupByRegion(dateEvents)
      .filter(([, regionEvents]) => regionEvents.length > 0);

    return (
      <div key={date} className='Day-group'>
        {!hideDayGroupTitle && <DayGroupTitle label={moment(date, 'MM-DD').format('ddd, MMM D')} />}
        {textOnly ? (
          <div className='cols'>
            {eventsByRegion.map(([region, regionEvents]) => (
              <section key={region} className='rg'>
                <h3>{region}</h3>
                <ul className='rows'>
                  {regionEvents.map((event, idx) => (
                    <EventListItemText
                      key={idx}
                      event={event}
                      onMapFocus={onMapFocus}
                      focusableEventKeys={focusableEventKeys}
                    />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <div className='fl'>
            {eventsByRegion.flatMap(([, regionEvents]) => regionEvents).map((event, idx) => (
              <EventListItemFlyer key={idx} event={event} />
            ))}
          </div>
        )}
      </div>
    );
  });

  return (
    <div id={id} className='Events-list'>
      <EventStructuredData eventsByDate={eventsByDate} />
      {dayGroups}
    </div>
  );
}
