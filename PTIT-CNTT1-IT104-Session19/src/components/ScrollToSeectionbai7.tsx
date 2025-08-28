import React, { useRef } from 'react';
import './bai7.css';

const ScrollToSectionbai7 = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const scrollToSection = () => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="scroll-wrapper">
      <div className="top-banner">
        <h1>🧭 Cuộn tới nội dung</h1>
        <button onClick={scrollToSection}>Đi tới phần nội dung</button>
      </div>

      <div className="filler-content">
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.</p>
        <p>Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.</p>
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.</p>
        <p>Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.</p>
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.</p>
        <p>Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.</p>
      </div>

      <div className="target-section" ref={sectionRef}>
        <h2> Đây là phần nội dung bạn đã cuộn tới!</h2>
      </div>
    </div>
  );
};

export default ScrollToSectionbai7;
