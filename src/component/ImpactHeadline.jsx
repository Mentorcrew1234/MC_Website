import React, { useState, useEffect } from 'react';

const WORDS = ['Experience', 'Learning', 'Opportunity', 'Growth'];
const WORD_CADENCE = 450; // ms per word (matching Hero's cadence for whole words)
const INITIAL_PAUSE = 200; // ms before first word appears
const COMPLETE_PAUSE = 3200; // ms pause with full headline visible before restarting loop
const RESTART_PAUSE = 400; // ms pause before typing starts again

/**
 * ImpactHeadline
 * Word-by-word typing animation for the Our Impact section heading:
 * "Experience • Learning • Opportunity • Growth"
 *
 * - Reveals "Experience" as one complete word
 * - Then reveals "• Learning" as one complete word
 * - Then reveals "• Opportunity" as one complete word
 * - Finally reveals "• Growth" as one complete word
 * - Preserves existing separators (•)
 * - Loops continuously with a pause on the complete text
 * - Uses smooth typing-style cursor
 * - Zero layout shift via ghost reservation layer
 * - Proper cleanup on unmount
 * - Respects prefers-reduced-motion
 */
const ImpactHeadline = ({ isVisible = true }) => {
  const [revealedCount, setRevealedCount] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Check reduced motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Trigger when section becomes visible or immediately if already visible
  useEffect(() => {
    if (isVisible && !hasStarted) {
      setHasStarted(true);
    }
  }, [isVisible, hasStarted]);

  // Word-by-word typing sequence with continuous loop
  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealedCount(WORDS.length);
      setIsTypingComplete(true);
      return;
    }

    if (!hasStarted) return;

    let timeoutId = null;
    let cancelled = false;

    const step = (count) => {
      if (cancelled) return;

      if (count < WORDS.length) {
        setRevealedCount(count + 1);
        if (count + 1 === WORDS.length) {
          setIsTypingComplete(true);

          // Pause at full text, then restart loop
          timeoutId = setTimeout(() => {
            if (cancelled) return;
            setRevealedCount(0);
            setIsTypingComplete(false);
            timeoutId = setTimeout(() => {
              step(0);
            }, RESTART_PAUSE);
          }, COMPLETE_PAUSE);
        } else {
          timeoutId = setTimeout(() => {
            step(count + 1);
          }, WORD_CADENCE);
        }
      }
    };

    timeoutId = setTimeout(() => {
      step(0);
    }, INITIAL_PAUSE);

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [hasStarted, prefersReducedMotion]);

  return (
    <h2
      className="stats-title"
      aria-label="Experience • Learning • Opportunity • Growth"
    >
      {/* Ghost text for layout reservation — guarantees zero CLS across all screen sizes */}
      <span className="stats-title-reservation" aria-hidden="true">
        {WORDS.map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="stats-title-sep">•</span>}
            <span className="stats-rotating-word">{word}</span>
          </React.Fragment>
        ))}
      </span>

      {/* Live animated word-by-word typing text */}
      <span className="stats-title-live" aria-hidden="true">
        {WORDS.slice(0, revealedCount).map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="stats-title-sep">•</span>}
            <span className="stats-rotating-word">{word}</span>
          </React.Fragment>
        ))}
        {!prefersReducedMotion && (
          <span className={`stats-typing-cursor ${isTypingComplete ? 'is-idle' : ''}`}>|</span>
        )}
      </span>
    </h2>
  );
};

export default ImpactHeadline;
