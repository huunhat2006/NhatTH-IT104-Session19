import React, { useEffect, useState } from 'react';
import './bai6.css';

const KeyTrackerbai6 = () => {
  const [keyPressed, setKeyPressed] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setKeyPressed(event.key.toUpperCase());
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="key-container">
      <h2>⌨️ Phím bạn vừa nhấn:</h2>
      {keyPressed && <div className="key-box">[{keyPressed}]</div>}
    </div>
  );
};

export default KeyTrackerbai6;
