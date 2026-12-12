import React from 'react';
import OtherEventLists from './OtherEventLists';
import { SecondaryLinks } from './Nav';

const Footer = ({ route }) => (
  <footer className='ft'>
    <OtherEventLists />
    <span className='fsec'><SecondaryLinks route={route} /></span>
  </footer>
);

export default Footer;
