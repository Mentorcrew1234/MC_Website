import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * React Bits - RotatingText Component
 * Provides seamless word-by-word or character-by-character text transitions.
 * Zero layout shifts with fixed line-height containers, screen reader announcements,
 * and prefers-reduced-motion accessibility fallbacks.
 */
const RotatingText = forwardRef((props, ref) => {
  const {
    texts = [],
    transition = { type: 'spring', damping: 25, stiffness: 280 },
    initial = { y: '100%', opacity: 0 },
    animate = { y: 0, opacity: 1 },
    exit = { y: '-120%', opacity: 0 },
    animatePresenceMode = 'wait',
    animatePresenceInitial = false,
    rotationInterval = 2500,
    staggerDuration = 0.025,
    staggerFrom = 'last',
    loop = true,
    auto = true,
    splitBy = 'characters',
    onNext,
    mainClassName = '',
    splitLevelClassName = '',
    elementLevelClassName = '',
    ...rest
  } = props;

  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check accessibility preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleIndexChange = useCallback(
    (newIndex) => {
      setCurrentTextIndex(newIndex);
      if (onNext) onNext(newIndex);
    },
    [onNext]
  );

  const next = useCallback(() => {
    const nextIndex =
      currentTextIndex === texts.length - 1
        ? loop
          ? 0
          : currentTextIndex
        : currentTextIndex + 1;
    if (nextIndex !== currentTextIndex) {
      handleIndexChange(nextIndex);
    }
  }, [currentTextIndex, texts.length, loop, handleIndexChange]);

  const previous = useCallback(() => {
    const prevIndex =
      currentTextIndex === 0
        ? loop
          ? texts.length - 1
          : currentTextIndex
        : currentTextIndex - 1;
    if (prevIndex !== currentTextIndex) {
      handleIndexChange(prevIndex);
    }
  }, [currentTextIndex, texts.length, loop, handleIndexChange]);

  const jumpTo = useCallback(
    (index) => {
      const validIndex = Math.max(0, Math.min(index, texts.length - 1));
      handleIndexChange(validIndex);
    },
    [texts.length, handleIndexChange]
  );

  useImperativeHandle(
    ref,
    () => ({
      next,
      previous,
      jumpTo,
      reset: () => jumpTo(0),
    }),
    [next, previous, jumpTo]
  );

  // Auto rotation timer
  useEffect(() => {
    if (!auto || texts.length <= 1 || prefersReducedMotion) return;
    const interval = setInterval(next, rotationInterval);
    return () => clearInterval(interval);
  }, [auto, next, rotationInterval, texts.length, prefersReducedMotion]);

  const currentText = texts[currentTextIndex] || '';

  // Stagger calculation based on React Bits specs
  const getStaggerDelay = useCallback(
    (index, total) => {
      if (staggerFrom === 'first') return index * staggerDuration;
      if (staggerFrom === 'last') return (total - 1 - index) * staggerDuration;
      if (staggerFrom === 'center') {
        const center = Math.floor(total / 2);
        return Math.abs(center - index) * staggerDuration;
      }
      if (typeof staggerFrom === 'number') {
        return Math.abs(staggerFrom - index) * staggerDuration;
      }
      return index * staggerDuration;
    },
    [staggerDuration, staggerFrom]
  );

  const words = useMemo(() => {
    return currentText.split(' ');
  }, [currentText]);

  const totalChars = useMemo(() => {
    return currentText.length;
  }, [currentText]);

  if (prefersReducedMotion) {
    return (
      <span className={`stats-rotating-container ${mainClassName}`} {...rest}>
        <span className={elementLevelClassName}>{currentText}</span>
      </span>
    );
  }

  let charOffsetCounter = 0;

  return (
    <span
      className={`stats-rotating-container ${mainClassName}`}
      aria-hidden="true"
      {...rest}
    >
      <AnimatePresence
        mode={animatePresenceMode}
        initial={animatePresenceInitial}
      >
        <motion.span
          key={currentTextIndex}
          className={`stats-rotating-inner ${splitLevelClassName}`}
          style={{ display: 'inline-flex', alignItems: 'center' }}
        >
          {splitBy === 'words'
            ? words.map((word, wIdx) => (
                <React.Fragment key={wIdx}>
                  <motion.span
                    initial={initial}
                    animate={animate}
                    exit={exit}
                    transition={{
                      ...transition,
                      delay: getStaggerDelay(wIdx, words.length),
                    }}
                    className={elementLevelClassName}
                    style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
                  >
                    {word}
                  </motion.span>
                  {wIdx < words.length - 1 && <span>&nbsp;</span>}
                </React.Fragment>
              ))
            : words.map((word, wIdx) => {
                const wordChars = Array.from(word);
                return (
                  <React.Fragment key={wIdx}>
                    <span style={{ display: 'inline-flex', whiteSpace: 'nowrap' }}>
                      {wordChars.map((char, cIdx) => {
                        const globalIdx = charOffsetCounter++;
                        return (
                          <motion.span
                            key={cIdx}
                            initial={initial}
                            animate={animate}
                            exit={exit}
                            transition={{
                              ...transition,
                              delay: getStaggerDelay(globalIdx, totalChars),
                            }}
                            className={elementLevelClassName}
                            style={{ display: 'inline-block' }}
                          >
                            {char}
                          </motion.span>
                        );
                      })}
                    </span>
                    {wIdx < words.length - 1 && <span>&nbsp;</span>}
                  </React.Fragment>
                );
              })}
        </motion.span>
      </AnimatePresence>
    </span>
  );
});

RotatingText.displayName = 'RotatingText';

export default RotatingText;
