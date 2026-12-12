import React from 'react';
import { Link } from 'react-router-dom';

const VIEWS = [
  ['TextAndImagesView', 'Flyers View', 'Flyers'],
  ['ShowsByVenueView', 'Shows by Venue', 'By Venue'],
  ['CalendarView', 'Calendar View', 'Calendar'],
  ['MapView', 'Map View', 'Map'],
  ['VenuesListView', 'Venues', 'Venues'],
];

export const scraperLogUrl = 'https://storage.googleapis.com/show-scraper-data/scraper.log';
export const suggestUrl = 'mailto:maxpleaner@gmail.com?subject=bayareashows.org%20suggestion';

export const SecondaryLinks = ({ route }) => (
  <>
    <Link to='/About' aria-current={route === 'About' ? 'page' : undefined}>About</Link>
    <a href={scraperLogUrl} target='_blank' rel='noopener noreferrer'>Scraper Log</a>
    <a href={suggestUrl}>Suggest Improvement</a>
  </>
);

const Nav = ({ route }) => (
  <header className='top'>
    <Link className='brand' to='/CalendarView' aria-label='Bay Area Shows home'>
      <svg viewBox='0 0 34 20' aria-hidden='true'><path d='M0 16.5h34M9 2.5v14M25 2.5v14M0 16 Q4.5 2.5 9 2.5 Q17 15 25 2.5 Q29.5 2.5 34 16' /></svg>
      <span>Bay Area Shows</span>
    </Link>
    <nav id='nav' aria-label='Views'>
      {VIEWS.map(([path, long, short]) => (
        <Link key={path} to={`/${path}`} aria-current={route === path ? 'page' : undefined}>
          <span className='f'>{long}</span><span className='s'>{short}</span>
        </Link>
      ))}
    </nav>
    <nav className='sec' aria-label='More'><SecondaryLinks route={route} /></nav>
  </header>
);

export default Nav;
