import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X } from 'lucide-react';
import '../style/SaveethaPosterPopup.css';

/**
 * SaveethaPosterPopup
 * 
 * Full-screen promotional poster popup for the Saveetha workshop / event.
 * Appears automatically 5 seconds after initial page load, once per session.
 */
const SaveethaPosterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const hasTriggeredRef = useRef(false);
  const closeButtonRef = useRef(null);
  const previouslyFocusedElementRef = useRef(null);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    // Smooth transition before removing from DOM
    const timer = setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      if (
        previouslyFocusedElementRef.current &&
        typeof previouslyFocusedElementRef.current.focus === 'function'
      ) {
        previouslyFocusedElementRef.current.focus();
      }
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  // 5-second initial load timer
  useEffect(() => {
    if (hasTriggeredRef.current) return;

    const timer = setTimeout(() => {
      hasTriggeredRef.current = true;
      previouslyFocusedElementRef.current = document.activeElement;
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Body scroll locking and Escape key handling
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button for keyboard accessibility
    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(focusTimer);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      className={`saveetha-poster-overlay ${isClosing ? 'is-closing' : ''}`}
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Promotional announcement: Saveetha MDP Masterclass Sign Up"
    >
      <button
        ref={closeButtonRef}
        type="button"
        className="saveetha-poster-close-btn"
        onClick={handleClose}
        aria-label="Close poster"
      >
        <X size={24} strokeWidth={2.4} aria-hidden="true" />
      </button>

      <div
        className="saveetha-poster-container"
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href="https://docs.google.com/forms/d/1_Jax8d7P79m5hc10pvoLv9B1DHsgS4zn2JJmrJesSec/edit"
          target="_blank"
          rel="noopener noreferrer"
          className="saveetha-poster-link"
          aria-label="Open Saveetha MDP Masterclass registration form"
        >
          <img
            src="/SEC_MDP_Poster2_SignUp.webp"
            alt="Saveetha Engineering College & MentorCrew MDP Masterclass — Click to Sign Up"
            className="saveetha-poster-img"
            loading="eager"
          />
        </a>
      </div>
    </div>
  );
};

export default SaveethaPosterPopup;
