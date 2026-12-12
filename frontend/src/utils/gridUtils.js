import moment from 'moment';
import { resolveDayKey } from './dateUtils';
import { eventMatchesSearch } from './eventFilterUtils';
import { groupByRegion } from './regionUtils';

export const DAY_ID = 'YYYY-MM-DD';

// Model for the venue-by-day grid: upcoming days, the regions present, and
// region -> venue -> day -> events, honouring the search text and region filter.
export const buildGridModel = (eventsByKey, { today = moment(), search = '', region = '' } = {}) => {
  const start = today.clone().startOf('day');
  const upcoming = [];
  Object.entries(eventsByKey || {}).forEach(([key, dateEvents]) => {
    const dayId = resolveDayKey(key, start).format(DAY_ID);
    if (dayId < start.format(DAY_ID)) return;
    dateEvents.forEach((event) => upcoming.push({ event, dayId, source: event.source }));
  });

  const lastDay = upcoming.reduce((max, { dayId }) => (dayId > max ? dayId : max), start.format(DAY_ID));
  const days = [];
  for (const d = start.clone(); d.format(DAY_ID) <= lastDay; d.add(1, 'day')) days.push(d.format(DAY_ID));

  const regions = groupByRegion(upcoming).filter(([, items]) => items.length).map(([name]) => name);

  const shown = upcoming.filter(({ event }) => eventMatchesSearch(event, search));
  const rows = groupByRegion(shown)
    .filter(([name, items]) => items.length && (!region || name === region))
    .map(([name, items]) => {
      const byVenue = {};
      items.forEach(({ event, dayId }) => {
        const venue = (byVenue[event.source.commonName] ||= { name: event.source.commonName, website: event.source.website, cells: {} });
        (venue.cells[dayId] ||= []).push(event);
      });
      const venues = Object.values(byVenue).sort((a, b) => a.name.localeCompare(b.name));
      venues.forEach((v) => Object.values(v.cells).forEach((c) => c.sort((a, b) => a.date.localeCompare(b.date))));
      return { region: name, venues };
    });

  return { days, regions, rows };
};
