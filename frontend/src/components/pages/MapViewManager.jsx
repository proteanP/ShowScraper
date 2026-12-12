import React, { useMemo, useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import * as Atoms from '../../state/atoms';
import { filterEventsList } from '../../utils/eventFilterUtils';
import useConsoleCommands from '../../hooks/useConsoleCommands';
import MapView from '../map/MapView';
import EventListView from '../event_list/EventListView';
import EventModal from '../event_list/EventModal';
import DayTabs from '../common/DayTabs';
import useVenues from '../../hooks/useVenues';
import { getEventKey } from '../../utils/eventLocationUtils';

const MapViewManager = () => {
  const allEvents = useRecoilValue(Atoms.eventsState);
  const venues = useRecoilValue(Atoms.venuesState);
  const [currentDay, setCurrentDay] = useRecoilState(Atoms.currentDayState);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [mapFocusRequest, setMapFocusRequest] = useState(null);

  useConsoleCommands(venues, allEvents);

  const events = useMemo(
    () => filterEventsList(allEvents || {}, currentDay, 'day', ''),
    [allEvents, currentDay]
  );
  const {
    eventsWithLocation,
    eventsWithoutLocationByDate,
    eventsWithoutLocationCount,
  } = useVenues(events);
  const focusableEventKeys = useMemo(
    () => new Set(eventsWithLocation.map((event) => getEventKey(event))),
    [eventsWithLocation]
  );
  const hasEvents = Object.values(events).some((list) => list.length > 0);

  const handleMapFocus = (event) => {
    setMapFocusRequest({ event, requestedAt: Date.now() });
  };

  return (
    <div className='page mapview'>
      <DayTabs count={14} current={currentDay} onSelect={setCurrentDay} />
      <MapView
        eventsWithLocation={eventsWithLocation}
        eventsWithoutLocationByDate={eventsWithoutLocationByDate}
        eventsWithoutLocationCount={eventsWithoutLocationCount}
        focusRequest={mapFocusRequest}
        onEventClick={setSelectedEvent}
      />
      {hasEvents ? (
        <EventListView
          id='map-text-listings'
          hideDayGroupTitle={true}
          textOnly={true}
          events={events}
          onMapFocus={handleMapFocus}
          focusableEventKeys={focusableEventKeys}
        />
      ) : (
        <div className='empty'>No shows listed for this day.</div>
      )}
      <EventModal
        isOpen={Boolean(selectedEvent)}
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
};

export default MapViewManager;
