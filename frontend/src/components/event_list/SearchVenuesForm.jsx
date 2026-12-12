import React from 'react';

const SearchVenuesForm = ({ onChange, value }) => (
  <input
    className='q'
    type='search'
    placeholder='Search venues or acts'
    aria-label='Search venues or acts'
    onChange={onChange}
    {...(value === undefined ? {} : { value })}
  />
);

export default SearchVenuesForm;
