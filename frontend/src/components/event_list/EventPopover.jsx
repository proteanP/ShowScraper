import React, { useEffect } from 'react';
import moment from 'moment';
import EventDetails from './EventDetails';
import { CloseIcon } from '../common/Icons';

// Details for a venue's shows on one day. Anchored beside `anchorRect` on wide screens,
// a bottom sheet on narrow ones (see CSS), or centred when there is no anchor.
const WIDTH = 380;

const EventPopover = ({ venue, website, day, events, anchorRect, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  let style;
  if (anchorRect) {
    let x = anchorRect.right + 6;
    if (x + WIDTH > window.innerWidth - 8) x = anchorRect.left - WIDTH - 6;
    style = { left: Math.max(8, x), top: Math.max(8, Math.min(anchorRect.top - 4, window.innerHeight - 340)) };
  }

  return (
    <>
      {!anchorRect && <div className='pop-backdrop' onClick={onClose} />}
      <div className={`pop on${anchorRect ? '' : ' center'}`} style={style} onClick={(e) => e.stopPropagation()}>
        <div className='ph'>
          <div>
            <b>{venue}</b>
            <span>{moment(day, 'YYYY-MM-DD').format('ddd MMM D')}</span>
            {website && <><br /><a href={website} target='_blank' rel='noopener noreferrer'>Venue site</a></>}
          </div>
          <button type='button' className='iconbtn' aria-label='Close' onClick={onClose}><CloseIcon /></button>
        </div>
        {events.map((event, idx) => <EventDetails key={idx} event={event} />)}
      </div>
    </>
  );
};

export default EventPopover;
