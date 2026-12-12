import React from 'react';
import EventListView from '../event_list/EventListView';
import { CloseIcon } from '../common/Icons';

// Shows without a known venue location.
const MissingEventsModal = ({ onClose, events }) => (
  <>
    <div className='pop-backdrop' onClick={onClose} />
    <div className='pop on center wide'>
      <div className='ph'>
        <div><b>Not on map</b></div>
        <button type='button' className='iconbtn' aria-label='Close' onClick={onClose}><CloseIcon /></button>
      </div>
      <div className='pop-body'>
        <EventListView textOnly={true} events={events} />
      </div>
    </div>
  </>
);

export default MissingEventsModal;
