import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import * as Atoms from '../../state/atoms';
import { groupByRegion } from '../../utils/regionUtils';

const regionId = (region) => `venues-${region.replace(/\W/g, '')}`;

// Venue directory by region (East Bay first) with upcoming-show counts linking to the grid.
const VenuesList = () => {
  const venues = useRecoilValue(Atoms.venuesState);
  const events = useRecoilValue(Atoms.eventsState);

  const regions = useMemo(
    () => groupByRegion((venues || []).map((venue) => ({ source: venue, ...venue })))
      .filter(([, list]) => list.length > 0),
    [venues]
  );
  const showCounts = useMemo(() => {
    const counts = {};
    Object.values(events || {}).flat().forEach((event) => {
      counts[event.source.name] = (counts[event.source.name] || 0) + 1;
    });
    return counts;
  }, [events]);

  if (regions.length === 0) {
    return <div className='page'><div className='empty'>Loading venues</div></div>;
  }

  return (
    <div className='page'>
      <h1>Venues</h1>
      <div className='tabs vjump'>
        {regions.map(([region]) => (
          <a
            key={region}
            href={`#${regionId(region)}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(regionId(region))?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {region}
          </a>
        ))}
      </div>
      {regions.map(([region, list]) => (
        <section key={region} className='vreg' id={regionId(region)}>
          <h2>{region}</h2>
          <div className='vcols'>
            {[...list].sort((a, b) => a.commonName.localeCompare(b.commonName)).map((venue) => {
              const count = showCounts[venue.name] || 0;
              return (
                <div key={venue.name} className='vv'>
                  <div className='n'>
                    {venue.website
                      ? <a href={venue.website} target='_blank' rel='noopener noreferrer'>{venue.commonName}</a>
                      : <span className='nm'>{venue.commonName}</span>}
                    {count > 0
                      ? <Link className='k' to={`/ShowsByVenueView?q=${encodeURIComponent(venue.commonName)}`}>{count} upcoming</Link>
                      : <span className='k'>none listed</span>}
                  </div>
                  {venue.desc && <p>{venue.desc}</p>}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

export default VenuesList;
