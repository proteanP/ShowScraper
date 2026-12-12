import React from 'react';

const AboutView = () => (
  <div className='page'>
    <div className='about'>
      <h1>About</h1>
      <p>
        Made by <a href='https://maxpleaner.com'>Max Pleaner</a>.{' '}
        <a href='https://github.com/maxpleaner/showscraper'>Source code on GitHub.</a>
      </p>
      <p>Over 40 web scrapers are run daily on the server.</p>
      <p>
        If you want to get your show added, the best way to get a wide audience is to use the
        &ldquo;Send Steve Mail&rdquo; link on <a href='http://www.foopee.com/punk/the-list/'>The List</a> and
        it will end up here the following day.
      </p>
      <p>I am looking for collaborators to improve this website or make other awesome things!</p>
    </div>
  </div>
);

export default AboutView;
