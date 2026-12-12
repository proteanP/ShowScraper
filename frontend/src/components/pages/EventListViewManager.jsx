import React, { useMemo, useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import EventListView from '../event_list/EventListView';
import * as Atoms from '../../state/atoms';
import { filterEventsList } from '../../utils/eventFilterUtils';
import SearchVenuesForm from '../event_list/SearchVenuesForm';
import DayTabs from '../common/DayTabs';

// Flyers View: pick a day, filter by search; EventListView renders the flyer wall.
const EventListViewManager = () => {
  const eventsFromStore = useRecoilValue(Atoms.eventsState);
  const [currentDay, setCurrentDay] = useRecoilState(Atoms.currentDayState);
  const [search, setSearch] = useState('');

  const events = useMemo(
    () => filterEventsList(eventsFromStore || {}, currentDay, 'day', search),
    [eventsFromStore, currentDay, search]
  );

  return (
    <div className='page'>
      <div className='flhead'>
        <DayTabs count={10} current={currentDay} onSelect={setCurrentDay} />
        <SearchVenuesForm onChange={(event) => setSearch(event.currentTarget.value)} />
      </div>
      <EventListView events={events} hideDayGroupTitle />
    </div>
  );
};

export default EventListViewManager;
