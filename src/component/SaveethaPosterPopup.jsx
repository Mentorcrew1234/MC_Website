import React, { useState, useEffect, useCallback } from 'react';
import '../style/SaveethaPosterPopup.css';

const SESSION_STORAGE_KEY = 'mc_saveetha_poster_dismissed';

const SaveethaPosterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if user already dismissed or saw the poster during this browser session
    try {
      if (sessionStorage.getItem(SESSION_STORAGE_KEY) === 'true') {
        return;
      }
    } catch (e) {
      // Ignore sessionStorage access errors (e.g. strict iframe settings)
    }

    // Full 5-second delay after initial mount
    const timer = setTimeout(() => {
      try {
        if (sessionStorage.getItem(SESSION_STORAGE_KEY) === 'true') {
          return;
        }
      } catch (e) {}

      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
    } catch (e) {}
  }, []);

  // Handle escape key and lock body scrolling while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return (
    <div
      className="saveetha-popup-overlay"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saveetha Engineering College Promotional Poster"
    >
      <div
        className="saveetha-popup-container"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="saveetha-popup-close-btn"
          onClick={handleClose}
          aria-label="Close poster"
        >
          &times;
        </button>
        <img
          src="/saveetha%20poster.jpeg"
          alt="MentorCrew and Saveetha Engineering College program poster"
          className="saveetha-popup-img"
        />
      </div>
    </div>
  );
};

export default SaveethaPosterPopup;