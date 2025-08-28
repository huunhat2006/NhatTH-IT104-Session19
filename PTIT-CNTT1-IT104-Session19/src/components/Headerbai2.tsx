import React, { useContext } from 'react';
import { ThemeContext } from './ThemeProviderbai2';

const Headerbai2 = () => {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <header>
      <h1>My Themed App</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
};

export default Headerbai2;
