import React from 'react';

const LISTS = [
  ['Indybay', 'https://indybay.org/calendar'],
  ['FunCheap', 'https://sf.funcheap.com/events/'],
  ['19hz', 'https://19hz.info/eventlisting_BayArea.php'],
  ['Meetup', 'https://www.meetup.com/find/?source=EVENTS&eventType=inPerson&sortField=DATETIME&location=us--ca--San%20Francisco&distance=twentyFiveMiles'],
];

const OtherEventLists = () => (
  <span className='lists'>
    <span className='lbl'>Other event lists</span>
    {LISTS.map(([name, href]) => (
      <a key={name} href={href} target='_blank' rel='noopener noreferrer'>{name}</a>
    ))}
  </span>
);

export default OtherEventLists;
