import moment from 'moment';
import { resolveDayKey, formatEventTime, dropOutOfRangeEvents } from './dateUtils';

describe('resolveDayKey', () => {
  const today = moment('2026-12-11');

  it('keeps today and later keys in the current year, earlier ones roll to next year', () => {
    expect(resolveDayKey('12-11', today).format('YYYY-MM-DD')).toBe('2026-12-11');
    expect(resolveDayKey('12-31', today).format('YYYY-MM-DD')).toBe('2026-12-31');
    expect(resolveDayKey('01-05', today).format('YYYY-MM-DD')).toBe('2027-01-05');
    expect(resolveDayKey('09-20', today).format('YYYY-MM-DD')).toBe('2027-09-20');
  });
});

describe('formatEventTime', () => {
  it('formats times compactly and hides midnight', () => {
    expect(formatEventTime('2026-12-04T19:30:00.000+00:00')).toBe('7:30p');
    expect(formatEventTime('2026-12-04T10:00:00.000+00:00')).toBe('10a');
    expect(formatEventTime('2026-12-04T00:00:00.000+00:00')).toBe('');
    expect(formatEventTime('2026-12-04T12:00:00.000+00:00')).toBe('12p');
  });
});

describe('dropOutOfRangeEvents', () => {
  it('keeps events from today through a year out', () => {
    const e = (date) => ({ date: `${date}T20:00:00.000+00:00` });
    const result = dropOutOfRangeEvents({
      '12-10': [e('2026-12-10')],
      '12-11': [e('2026-12-11'), e('2025-12-11')],
      '03-05': [e('2026-03-05'), e('2027-03-05')],
      '04-01': [e('2028-04-01')],
    }, moment('2026-12-11'));
    expect(Object.keys(result).sort()).toEqual(['03-05', '12-11']);
    expect(result['12-11']).toHaveLength(1);
    expect(result['03-05']).toHaveLength(1);
  });
});
