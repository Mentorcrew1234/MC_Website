import React, { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';

/**
 * React Bits - TextType Component (GSAP-powered)
 * Frame-accurate typing cadence, blinking cursor, layout stability,
 * and support for custom structured multi-segment formatting.
 */
const TextType = ({
  text = '',
  speed = 45, // ms per character
  delay = 0.25, // initial delay in seconds
  cursor = true,
  cursorChar = '|',
  cursorClassName = 'text-type-cursor',
  className = '',
  loop = false,
  pauseDuration = 4000,
  onComplete,
  renderContent,
  ...rest
}) => {
  const [charIndex, setCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const progressRef = useRef({ count: 0 });

  const totalLength = useMemo(() => {
    return typeof text === 'string' ? text.length : 0;
  }, [text]);

  // Reduced motion preference check
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // GSAP typing animation
  useEffect(() => {
    if (prefersReducedMotion) {
      setCharIndex(totalLength);
      setIsComplete(true);
      return;
    }

    if (totalLength === 0) return;

    progressRef.current.count = 0;
    setCharIndex(0);
    setIsComplete(false);

    const duration = (totalLength * speed) / 1000;

    const tween = gsap.to(progressRef.current, {
      count: totalLength,
      duration,
      delay,
      ease: 'none',
      onUpdate: () => {
        setCharIndex(Math.floor(progressRef.current.count));
      },
      onComplete: () => {
        setCharIndex(totalLength);
        setIsComplete(true);
        if (onComplete) onComplete();
      }
    });

    return () => {
      tween.kill();
    };
  }, [totalLength, speed, delay, prefersReducedMotion, onComplete]);

  // If a custom render function is provided for multi-line / multi-color segments
  if (typeof renderContent === 'function') {
    return (
      <div className={`text-type-wrapper ${className}`} {...rest}>
        {renderContent(charIndex, isComplete, {
          cursor,
          cursorChar,
          cursorClassName,
          isReducedMotion: prefersReducedMotion
        })}
      </div>
    );
  }

  const visibleText = text.slice(0, charIndex);

  return (
    <span className={`text-type-wrapper ${className}`} {...rest}>
      <span className="text-type-content">{visibleText}</span>
      {cursor && (
        <span className={`text-type-cursor ${cursorClassName} ${isComplete ? 'is-idle' : ''}`}>
          {cursorChar}
        </span>
      )}
    </span>
  );
};

export default TextType;
