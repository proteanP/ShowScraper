import React from 'react';

const MissingEventsNotice = ({ count, onClick }) => {
  if (!count) return null;
  return (
    <button type='button' className='map-missing' onClick={onClick}>
      {count} not on map
    </button>
  );
};

export default MissingEventsNotice;
