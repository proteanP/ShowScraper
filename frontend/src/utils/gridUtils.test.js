import moment from 'moment';
import { buildGridModel } from './gridUtils';

const src = (commonName, region) => ({ name: commonName, commonName, region });
const ev = (title, date, source) => ({ title, date: `${date}T20:00:00.000+00:00`, source });
const today = moment('2026-12-10');

const eventsByKey = {
  '12-10': [ev('A', '2026-12-10', src('Zed', 'San Francisco')), ev('B', '2026-12-10', src('Bar', 'East Bay'))],
  '12-12': [ev('C', '2026-12-12', src('Bar', 'Berkeley / East Bay'))],
  '01-02': [ev('D', '2027-01-02', src('Zed', 'San Francisco'))],
};

describe('buildGridModel', () => {
  const model = buildGridModel(eventsByKey, { today });

  it('spans today through the last event, across the new year', () => {
    expect(model.days[0]).toBe('2026-12-10');
    expect(model.days.at(-1)).toBe('2027-01-02');
    expect(model.days).toHaveLength(24);
  });

  it('lists East Bay before San Francisco and groups aliases', () => {
    expect(model.regions).toEqual(['East Bay', 'San Francisco']);
    expect(model.rows[0].venues[0].cells['2026-12-12']).toHaveLength(1);
  });

  it('filters by search and region', () => {
    expect(buildGridModel(eventsByKey, { today, search: 'zed' }).rows.map((r) => r.region)).toEqual(['San Francisco']);
    expect(buildGridModel(eventsByKey, { today, region: 'East Bay' }).rows).toHaveLength(1);
  });
});
