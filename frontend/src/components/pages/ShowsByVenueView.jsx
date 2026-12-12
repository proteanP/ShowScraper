import React, { useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import moment from 'moment';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import * as Atoms from '../../state/atoms';
import { buildGridModel } from '../../utils/gridUtils';
import { headliner } from '../../utils/textUtils';
import SearchVenuesForm from '../event_list/SearchVenuesForm';
import EventPopover from '../event_list/EventPopover';
import { ChevronLeft, ChevronRight } from '../common/Icons';

const NARROW = '(max-width:700px)';
const VENUE_COL = 224;

// Columns that fit the scroll area: 4 on small, 9 on very wide screens.
const columnWidth = (scrollEl) => {
  const w = window.innerWidth;
  if (w <= 700) return null;
  const n = w >= 2200 ? 9 : w >= 1300 ? 6 : w >= 1100 ? 5 : 4;
  return Math.floor((scrollEl.clientWidth - VENUE_COL) / n);
};

const rangeLabel = (a, b) => {
  const x = moment(a);
  const y = moment(b);
  if (a === b) return x.format('ddd MMM D');
  return `${x.format('MMM D')} \u2013 ${x.month() !== y.month() ? y.format('MMM D') : y.format('D')}`;
};

// Venue-by-day grid: one column per day, one row per venue, grouped by region.
const ShowsByVenueView = () => {
  const events = useRecoilValue(Atoms.eventsState);
  const setCurrentDay = useSetRecoilState(Atoms.currentDayState);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get('q') || '');
  const [region, setRegion] = useState('');
  const [closed, setClosed] = useState(() => new Set());
  const [sel, setSel] = useState(null);
  const [range, setRange] = useState('');
  const pageRef = useRef(null);
  const scrollRef = useRef(null);
  const deferredSearch = useDeferredValue(search);

  const model = useMemo(
    () => buildGridModel(events, { search: deferredSearch, region }),
    [events, deferredSearch, region]
  );
  const today = model.days[0];

  const windowIndexes = () => {
    const sc = scrollRef.current;
    const dh = sc?.querySelector('.dh');
    if (!sc || !dh) return [0, 0];
    const w = dh.getBoundingClientRect().width;
    const i = Math.min(model.days.length - 1, Math.max(0, Math.round(sc.scrollLeft / w)));
    const visible = Math.max(1, Math.floor((sc.clientWidth - VENUE_COL) / w));
    return [i, Math.min(model.days.length - 1, i + visible - 1)];
  };

  const updateRange = () => {
    const [i, j] = windowIndexes();
    if (model.days.length) setRange(rangeLabel(model.days[i], model.days[Math.max(i, j)]));
  };

  useLayoutEffect(() => {
    const size = () => {
      const cw = columnWidth(scrollRef.current);
      if (cw) pageRef.current.style.setProperty('--cw', `${cw}px`);
      else pageRef.current.style.removeProperty('--cw');
      updateRange();
    };
    size();
    window.addEventListener('resize', size);
    return () => window.removeEventListener('resize', size);
  }, [model]);

  useEffect(() => {
    if (!sel) return undefined;
    const onDocClick = (e) => {
      if (!e.target.closest('.pop') && !e.target.closest('.c.has')) setSel(null);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [sel]);

  const step = (dir) => {
    const sc = scrollRef.current;
    const w = sc.querySelector('.dh').getBoundingClientRect().width;
    const [i, j] = windowIndexes();
    sc.scrollBy({ left: dir * w * Math.max(1, j - i + 1), behavior: 'smooth' });
  };

  const toggleRegion = (name) => setClosed((prev) => {
    const next = new Set(prev);
    if (!next.delete(name)) next.add(name);
    return next;
  });

  const openDay = (dayId) => {
    setCurrentDay(moment(dayId));
    navigate('/CalendarView');
  };

  const openCell = (e, venue, dayId, dayEvents) => {
    setSel({ venue, dayId, events: dayEvents, rect: e.currentTarget.getBoundingClientRect() });
  };

  const style = { '--n': model.days.length };
  let lastMonth = -1;

  return (
    <div className='grid-page' ref={pageRef}>
      <div className='gtool'>
        <h1>Shows by Venue</h1>
        <div className='tabs' id='rg'>
          {['', ...model.regions].map((name) => (
            <button key={name} type='button' aria-pressed={region === name} onClick={() => setRegion(name)}>
              {name || 'All'}
            </button>
          ))}
        </div>
        <select className='rsel' aria-label='Region' value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value=''>All regions</option>
          {model.regions.map((name) => <option key={name}>{name}</option>)}
        </select>
        <SearchVenuesForm value={search} onChange={(e) => setSearch(e.target.value)} />
        <div className='sp rngn'>
          <button type='button' className='iconbtn' aria-label='Back one week' onClick={() => step(-1)}><ChevronLeft /></button>
          <span className='rng'>{range}</span>
          <button type='button' className='iconbtn' aria-label='Forward one week' onClick={() => step(1)}><ChevronRight /></button>
          <button type='button' className='td' onClick={() => scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' })}>Today</button>
        </div>
      </div>

      <div id='scroll' ref={scrollRef} onScroll={() => { updateRange(); setSel(null); }}>
        <div id='grid'>
          <div className='row head' style={style}>
            <div className='vn'>Venue</div>
            {model.days.map((dayId) => {
              const d = moment(dayId);
              const showMonth = d.month() !== lastMonth || dayId === today;
              lastMonth = d.month();
              return (
                <button
                  key={dayId}
                  type='button'
                  className={`dh${d.day() % 6 === 0 ? ' we' : ''}${dayId === today ? ' today' : ''}`}
                  title={`Open ${d.format('ddd MMM D')} as a list`}
                  onClick={() => openDay(dayId)}
                >
                  {showMonth && <span className='mo'>{d.format('MMM')}</span>}
                  <small>{d.format('ddd')}</small>
                  <b>{d.date()}</b>
                </button>
              );
            })}
          </div>

          {model.rows.length === 0 && <div className='empty grid-empty'>No shows match.</div>}

          {model.rows.map(({ region: name, venues }) => (
            <React.Fragment key={name}>
              <div className='row reg' style={style} onClick={() => toggleRegion(name)}>
                <div className='vn'>{closed.has(name) ? '+' : '\u2212'} {name}</div>
                {model.days.map((dayId) => <div key={dayId} />)}
              </div>
              {!closed.has(name) && venues.map((venue) => (
                <div key={venue.name} className='row' style={style}>
                  <div className='vn'>
                    {venue.website
                      ? <a href={venue.website} target='_blank' rel='noopener noreferrer'>{venue.name}</a>
                      : <span>{venue.name}</span>}
                  </div>
                  {model.days.map((dayId) => {
                    const dayEvents = venue.cells[dayId];
                    if (!dayEvents) return <div key={dayId} className='c' />;
                    const selected = sel && sel.venue === venue.name && sel.dayId === dayId;
                    return (
                      <button
                        key={dayId}
                        type='button'
                        className={`c has${selected ? ' sel' : ''}${dayEvents.length > 1 ? ' m' : ''}`}
                        onClick={(e) => openCell(e, venue.name, dayId, dayEvents)}
                      >
                        <span className='t'>{headliner(dayEvents[0].title)}</span>
                        {dayEvents.length > 1 && (
                          <span className='tk'>{Array.from({ length: Math.min(5, dayEvents.length - 1) }, (_, i) => <i key={i} />)}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {sel && (
        <EventPopover
          venue={sel.venue}
          website={sel.events[0].source.website}
          day={sel.dayId}
          events={sel.events}
          anchorRect={sel.rect}
          onClose={() => setSel(null)}
        />
      )}
    </div>
  );
};

export default ShowsByVenueView;
