import React from 'react';
import ThreeArrowProcess from './ThreeArrowProcess';
import '../style/FloatingGlassArrow.css';

/**
 * FloatingGlassArrow
 * Floating widget fixed at the bottom-left of the viewport,
 * balancing the WhatsApp button at the bottom-right.
 * Contains the native coded Good → To → Great compounding growth arrow process.
 */
const FloatingGlassArrow = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      scrollToTop();
    }
  };

  return (
    <button
      type="button"
      className="floating-glass-arrow-btn"
      onClick={scrollToTop}
      onKeyDown={handleKeyDown}
      aria-label="Back to top — Good to Great compounding growth"
      title="Back to top"
    >
      <ThreeArrowProcess />
    </button>
  );
};

export default FloatingGlassArrow;
