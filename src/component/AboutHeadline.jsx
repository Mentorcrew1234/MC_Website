import React from 'react';

/**
 * AboutHeadline
 * Static headline: "Building the workforce of tomorrow."
 * - "Building the workforce of " in deep navy (#102747 / #073763)
 * - "tomorrow." in radiant cyan/electric-blue gradient (.text-gradient)
 * Displays completely and immediately with ZERO typing animation and ZERO layout shift.
 */
const AboutHeadline = ({ className = '' }) => {
  return (
    <h2 className={`about-static-headline ${className}`}>
      <span className="about-headline-navy">Building the workforce of </span>
      <span className="about-headline-accent text-gradient">tomorrow.</span>
    </h2>
  );
};

export default AboutHeadline;
