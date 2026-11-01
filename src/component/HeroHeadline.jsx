import React, { useState, useEffect, useRef } from 'react';

const LINE_1 = 'Striving to create an ecosystem of';
const LINE_2 = 'limitless possibilities';
const CHAR_CADENCE = 50; // ms per character (~50ms cadence)
const COMPLETE_PAUSE = 3600; // 3.6s pause on full headline before restarting loop
const RESTART_PAUSE = 500; // 0.5s pause before typing starts again

/**
 * HeroHeadline
 * Robust React typing animation for the primary hero headline.
 * - Explicit mandatory line break between Line 1 and Line 2
 * - First line: "Striving to create an ecosystem of" (Deep navy #073763)
 * - Second line: "limitless possibilities" (Cyan/electric-blue gradient #0878E8 -> #12B8C4)
 * - Types character by character at ~50ms cadence
 * - Cursor attached directly to the current typed character
 * - Pauses at completion, then restarts smoothly
 * - Stable ghost layer guarantees zero layout shift (CLS = 0)
 * - Full cleanup on unmount, handles React Strict Mode safely
 * - Respects prefers-reduced-motion
 */
const HeroHeadline = () => {
  const [displayedLine1, setDisplayedLine1] = useState('');
  const [displayedLine2, setDisplayedLine2] = useState('');
  const [activeLine, setActiveLine] = useState(1); // 1 or 2
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check reduced motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Frame-accurate, clean React typing loop
  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedLine1(LINE_1);
      setDisplayedLine2(LINE_2);
      setActiveLine(2);
      setIsTypingComplete(true);
      return;
    }

    let timeoutId = null;
    let cancelled = false;

    // Typing step function
    const step = (l1Idx, l2Idx) => {
      if (cancelled) return;

      // Phase 1: Typing Line 1
      if (l1Idx < LINE_1.length) {
        setDisplayedLine1(LINE_1.slice(0, l1Idx + 1));
        setActiveLine(1);
        setIsTypingComplete(false);
        timeoutId = setTimeout(() => {
          step(l1Idx + 1, 0);
        }, CHAR_CADENCE);
        return;
      }

      // Phase 2: Typing Line 2
      if (l2Idx < LINE_2.length) {
        setDisplayedLine1(LINE_1);
        setDisplayedLine2(LINE_2.slice(0, l2Idx + 1));
        setActiveLine(2);
        setIsTypingComplete(false);
        timeoutId = setTimeout(() => {
          step(LINE_1.length, l2Idx + 1);
        }, CHAR_CADENCE);
        return;
      }

      // Phase 3: Both lines completely typed
      setDisplayedLine1(LINE_1);
      setDisplayedLine2(LINE_2);
      setActiveLine(2);
      setIsTypingComplete(true);

      // Pause at full text, then restart loop
      timeoutId = setTimeout(() => {
        if (cancelled) return;
        setDisplayedLine1('');
        setDisplayedLine2('');
        setActiveLine(1);
        setIsTypingComplete(false);
        timeoutId = setTimeout(() => {
          step(0, 0);
        }, RESTART_PAUSE);
      }, COMPLETE_PAUSE);
    };

    // Initial launch after brief mounting delay
    timeoutId = setTimeout(() => {
      step(0, 0);
    }, 250);

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [prefersReducedMotion]);

  return (
    <h2
      className="hero-tagline"
      aria-label={`${LINE_1} ${LINE_2}`}
    >
      {/* Ghost text for layout reservation — guarantees zero CLS across all screen sizes */}
      <span className="hero-tagline-reservation" aria-hidden="true">
        <span className="hero-tagline-block hero-tagline-block-1">
          {LINE_1}
        </span>
        <span className="hero-tagline-block hero-tagline-block-2">
          <span className="hero-tagline-accent">{LINE_2}</span>
        </span>
      </span>

      {/* Live animated typing text */}
      <span className="hero-tagline-live" aria-hidden="true">
        <span className="hero-tagline-block hero-tagline-block-1">
          <span className="hero-tagline-navy">{displayedLine1}</span>
          {!prefersReducedMotion && activeLine === 1 && !isTypingComplete && (
            <span className="hero-typing-cursor">|</span>
          )}
        </span>
        <span className="hero-tagline-block hero-tagline-block-2">
          <span className="hero-tagline-accent">{displayedLine2}</span>
          {!prefersReducedMotion && activeLine === 2 && (
            <span className={`hero-typing-cursor ${isTypingComplete ? 'is-idle' : ''}`}>|</span>
          )}
        </span>
      </span>
    </h2>
  );
};

export default HeroHeadline;
