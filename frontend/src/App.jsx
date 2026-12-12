import './App.css';

import React, { useEffect } from 'react';

import Nav from './components/header/Nav';
import Footer from './components/header/Footer';
import EventListViewManager from './components/pages/EventListViewManager';
import MapViewManager from './components/pages/MapViewManager';
import AboutView from './components/pages/AboutView';
import VenuesList from './components/event_list/VenuesList';
import ShowsByVenueView from './components/pages/ShowsByVenueView';
import CalendarViewManager from './components/pages/CalendarViewManager';
import GcsDataLoader from "./utils/GcsDataLoader"
import AIResearchModal from './components/ai_research/AIResearchModal';
import { dropOutOfRangeEvents } from './utils/dateUtils';
import { applyPageMetadata } from './utils/seoMetadata';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import * as Atoms from './state/atoms';

function App({ route }) {
  const setEvents = useSetRecoilState(Atoms.eventsState);
  const setVenues = useSetRecoilState(Atoms.venuesState);
  const events = useRecoilValue(Atoms.eventsState);

  useEffect(() => {
    applyPageMetadata(route);
  }, [route]);

  useEffect(() => {
    const fetchJsonData = async () => {
      const venues = await GcsDataLoader.loadVenueData();
      const events = await GcsDataLoader.loadEventData(venues);
      setVenues(venues);
      setEvents(dropOutOfRangeEvents(events));
    };

    fetchJsonData();
  }, []);

  const hasEvents = Object.keys(events || {}).length > 0;
  const loadingMessage = <div className='page'><div className='empty'>Loading shows</div></div>;

  let currentView;
  if (route === "TextAndImagesView") {
    currentView = hasEvents ? <EventListViewManager /> : loadingMessage;
  }
  if (route === "ShowsByVenueView") {
    currentView = hasEvents ? <ShowsByVenueView /> : loadingMessage;
  }
  if (route === "CalendarView") {
    currentView = hasEvents ? <CalendarViewManager /> : loadingMessage;
  }
  if (route === "MapView") { currentView = <MapViewManager />; }
  if (route === "VenuesListView") { currentView = <VenuesList />; }
  if (route === "About") { currentView = <AboutView />; }

  return (
      <div className={`App-body${route === 'ShowsByVenueView' ? ' fill' : ''}`}>
        <Nav route={route} />
        <main>{currentView}</main>
        <Footer route={route} />
        <AIResearchModal />
      </div>
  );
}

export { App }
