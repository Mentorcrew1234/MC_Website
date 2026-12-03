import React, { useState, useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import '../style/SaveethaPosterPopup.css';

const SIGNUP_URL = 'https://docs.google.com/forms/d/1_Jax8d7P79m5hc10pvoLv9B1DHsgS4zn2JJmrJesSec/viewform';

const SaveethaPosterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Clear any previous dismissal session keys so refresh always triggers popup
    try {
      sessionStorage.removeItem('mc_saveetha_poster_dismissed');
      sessionStorage.removeItem('mc_saveetha_mdp_poster_dismissed_v2');
    } catch (e) {}

    // Full 5-second delay after initial mount/refresh, regardless of page scroll position
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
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
      aria-label="Saveetha Engineering College and MentorCrew MDP Masterclass Poster"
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
          title="Close poster"
        >
          <X size={20} strokeWidth={2.5} />
        </button>
        <a
          href={SIGNUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="saveetha-popup-link"
          title="Click to register for the Saveetha MDP Masterclass"
        >
          <picture>
            <source srcSet="/SEC_MDP_Signup.webp" type="image/webp" />
            <source srcSet="/SEC_MDP_Signup.png" type="image/png" />
            <img
              src="/SEC_MDP_Signup.png"
              alt="MentorCrew & Saveetha Engineering College - The MDP Masterclass: From Star Performer to Manager (12 & 13 December 2026)"
              className="saveetha-popup-img"
            />
          </picture>
        </a>
      </div>
    </div>
  );
};

export default SaveethaPosterPopup;