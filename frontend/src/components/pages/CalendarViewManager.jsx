import React, { useEffect, useMemo, useState } from 'react';
import moment from 'moment';
import { useRecoilState, useRecoilValue } from 'recoil';
import * as Atoms from '../../state/atoms';
import SearchVenuesForm from '../event_list/SearchVenuesForm';
import EventListView from '../event_list/EventListView';
import { FILE_DATE_FORMAT, resolveDayKey } from '../../utils/dateUtils';
import { eventMatchesSearch } from '../../utils/eventFilterUtils';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const buildCalendarCells = (displayMonth) => {
  const monthStart = displayMonth.clone().startOf('month');
  const gridStart = monthStart.clone().startOf('week');
  const weeks = Math.ceil((monthStart.day() + monthStart.daysInMonth()) / 7);

  return Array.from({ length: weeks * 7 }, (_, idx) => gridStart.clone().add(idx, 'days'));
};

// First month with listings through the last one (always including this month).
const listedMonths = (allEvents) => {
  const today = moment().startOf('month');
  let first = today;
  let last = today;
  Object.keys(allEvents || {}).forEach((key) => {
    const month = resolveDayKey(key).startOf('month');
    if (month.isBefore(first)) first = month;
    if (month.isAfter(last)) last = month;
  });
  const months = [];
  for (const m = first.clone(); !m.isAfter(last); m.add(1, 'month')) months.push(m.clone());
  return months;
};

const CalendarViewManager = () => {
  const allEvents = useRecoilValue(Atoms.eventsState);
  const [currentDay, setCurrentDay] = useRecoilState(Atoms.currentDayState);
  const [displayMonth, setDisplayMonth] = useState(currentDay.clone().startOf('month'));
  const [search, setSearch] = useState('');

  useEffect(() => {
    document.querySelector('.mtabs [aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [displayMonth]);

  const months = useMemo(() => listedMonths(allEvents), [allEvents]);
  const calendarCells = useMemo(() => buildCalendarCells(displayMonth), [displayMonth]);
  const today = moment();
  const dayKey = currentDay.format(FILE_DATE_FORMAT);

  const filteredDayEvents = useMemo(
    () => (allEvents?.[dayKey] || []).filter((event) => eventMatchesSearch(event, search)),
    [allEvents, dayKey, search]
  );
  const selectedEvents = useMemo(() => ({ [dayKey]: filteredDayEvents }), [dayKey, filteredDayEvents]);

  const selectDay = (date) => {
    setCurrentDay(date.clone());
    setDisplayMonth(date.clone().startOf('month'));
    if (window.matchMedia('(max-width:700px)').matches) {
      document.getElementById('day-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectMonth = (month) => {
    setDisplayMonth(month.clone());
    if (!currentDay.isSame(month, 'month')) {
      const first = month.isSame(today, 'month') ? today.clone().startOf('day') : month.clone();
      setCurrentDay(first);
    }
  };

  return (
    <div className='page'>
      <div className='calwrap'>
        <div className='calbox'>
          <div className='tabs mtabs'>
            {months.map((month) => (
              <button
                key={month.format('YYYY-MM')}
                type='button'
                aria-pressed={month.isSame(displayMonth, 'month')}
                onClick={() => selectMonth(month)}
              >
                {month.format('MMMM YYYY')}
              </button>
            ))}
          </div>
          <div className='dow'>
            {DAY_LABELS.map((label) => <span key={label}>{label}</span>)}
          </div>
          <div className='cg'>
            {calendarCells.map((date) => {
              const count = date.isBefore(today, 'day') ? 0 : allEvents?.[date.format(FILE_DATE_FORMAT)]?.length || 0;
              const classes = [
                date.day() % 6 === 0 ? 'we' : '',
                date.month() === displayMonth.month() ? '' : 'out',
                count ? '' : 'none',
                count >= 30 ? 'hot' : '',
                date.isSame(today, 'day') ? 'today' : '',
                date.isSame(currentDay, 'day') ? 'sel' : '',
              ].filter(Boolean).join(' ');

              return (
                <button
                  key={date.format('YYYY-MM-DD')}
                  type='button'
                  className={classes}
                  disabled={!count}
                  aria-label={`${date.format('dddd MMMM D')}, ${count} show${count === 1 ? '' : 's'}`}
                  onClick={() => selectDay(date)}
                >
                  <b>{date.date()}</b>
                  <i>{count || ''}</i>
                </button>
              );
            })}
          </div>
        </div>

        <div id='day-list'>
          <div className='dayhd'><h1>{currentDay.format('dddd, MMM D')}</h1></div>
          <div className='dayfilter'>
            <SearchVenuesForm onChange={(event) => setSearch(event.currentTarget.value)} />
          </div>
          {filteredDayEvents.length > 0 ? (
            <EventListView textOnly events={selectedEvents} hideDayGroupTitle />
          ) : (
            <div className='empty'>{search ? 'No shows match.' : 'No shows listed for this day.'}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarViewManager;
