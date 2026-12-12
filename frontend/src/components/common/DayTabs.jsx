import React from 'react';
import moment from 'moment';

// Row of day buttons starting today; `current` is a moment.
const DayTabs = ({ count, current, onSelect }) => {
  const today = moment().startOf('day');
  const days = Array.from({ length: count }, (_, i) => today.clone().add(i, 'days'));
  return (
    <div className='dtabs'>
      {days.map((day) => (
        <button
          key={day.format('MM-DD')}
          type='button'
          aria-pressed={day.isSame(current, 'day')}
          onClick={() => onSelect(day)}
        >
          {day.isSame(today, 'day') ? 'Today' : day.format('ddd D')}
        </button>
      ))}
    </div>
  );
};

export default DayTabs;
