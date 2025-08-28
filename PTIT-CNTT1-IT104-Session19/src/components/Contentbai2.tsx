import React, { useContext } from 'react';
import { ThemeContext } from './ThemeProviderbai2';

const Contentbai2 = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <main>
      <p>Đây là phần nội dung chính của ứng dụng.</p>
      <p>Theme hiện tại: <strong>{theme.toUpperCase()}</strong></p>
    </main>
  );
};

export default Contentbai2;
