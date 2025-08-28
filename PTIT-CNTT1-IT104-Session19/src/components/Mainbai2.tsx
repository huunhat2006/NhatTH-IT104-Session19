import React from 'react';
import { ThemeProvider } from './ThemeProviderbai2';
import Headerbai2 from './Headerbai2';
import Contentbai2 from './Contentbai2';
import './Mainbai2.css';

const Mainbai2 = () => {
  return (
    <ThemeProvider>
      <Headerbai2 />
      <Contentbai2 />
    </ThemeProvider>
  );
};

export default Mainbai2;
