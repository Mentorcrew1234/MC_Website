import React from 'react';
import MarbleSprite from './MarbleSprite';
import '../style/ComingSoonSection.css';

/**
 * ComingSoonSection — Strictly Minimal Two-Column Layout
 *
 * Left Side:
 * - ONLY the original Cobalt Sprite / MarbleSprite WebGL animation.
 * - Preserves glass capsule, blue character, pill eyes, blinking, floating, and cursor tracking.
 * - No dashboard, monitoring panels, borders, badges, telemetry, or technical metadata.
 *
 * Right Side:
 * - ONLY:
 *   Heading: "We're Cooking Something Exciting."
 *   Description: "We're building something special to bring learning, talent and opportunities together. Our next chapter is taking shape, and we can't wait to share it with you."
 * - Clean, premium MentorCrew typography.
 */
const ComingSoonSection = () => {
  return (
    <section className="coming-soon-wrapper" aria-label="MentorCrew Products — Coming Soon">
      <div className="coming-soon-container">
        {/* LEFT COLUMN: ONLY Cobalt Sprite animation */}
        <div className="coming-soon-animation-col">
          <div className="sprite-viewport">
            <MarbleSprite
              face="eyes"
              background="transparent"
              scale={96}
              spriteColor="#08A8E8"
              frost={5}
              follow="page"
              reach={10}
              lean={8}
              blink={10}
              float={12}
            />
          </div>
        </div>

        {/* RIGHT COLUMN: ONLY Heading and Description */}
        <div className="coming-soon-text-col">
          <h1 className="coming-soon-heading">
            We're Cooking Something <span className="text-gradient">Exciting.</span>
          </h1>
          <p className="coming-soon-description">
            We're building something special to bring learning, talent and opportunities together. Our next chapter is taking shape, and we can't wait to share it with you.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ComingSoonSection;
