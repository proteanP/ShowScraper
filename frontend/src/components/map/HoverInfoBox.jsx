import React from 'react';

const HoverInfoBox = ({ event }) => {
  if (!event) return null;
  return (
    <div className='map-hover-info-box'>
      <b>{event.source.commonName || event.source.name}</b>
      <span>{event.title}</span>
    </div>
  );
};

export default HoverInfoBox;
