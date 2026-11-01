import React, { useEffect, useRef } from 'react';
import { Flame, Eye } from 'lucide-react';
import '../style/VisionMission.css';

const VisionMissionPage = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay handled safely
      });
    }
  }, []);

  return (
    <div className="vm-single-screen-root">
      <main className="vm-main-container">
        {/* LEFT COLUMN: DART VIDEO (~42-45%) */}
        <div className="vm-video-column">
          <div className="vm-video-card">
            <video
              ref={videoRef}
              src="/mission.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="vm-video-element"
              aria-label="MentorCrew Mission Video"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: ORIGINAL MISSION & VISION */}
        <div className="vm-text-column">
          {/* MISSION */}
          <section className="vm-editorial-block vm-block-mission" aria-label="Our Mission">
            <div className="vm-editorial-header">
              <div className="vm-icon-box" aria-hidden="true">
                <Flame size={20} />
              </div>
              <h2 className="vm-editorial-title">MISSION</h2>
            </div>
            <div className="vm-editorial-divider" aria-hidden="true" />
            <p className="vm-editorial-desc">
              A dynamic, vibrant, value-based organization that is committed to deliver learning and counsel of the highest excellence to prepare students and professionals for career readiness and successfully leverage entrepreneurial avenues/opportunities. MentorCrew is astute in spotting lacunae and opportunity in addressing the skill gaps and promoting continuous learning &amp; development for workforce and businesses alike, now and for the future.
            </p>
          </section>

          {/* VISION */}
          <section className="vm-editorial-block vm-block-vision" aria-label="Our Vision">
            <div className="vm-editorial-header">
              <div className="vm-icon-box" aria-hidden="true">
                <Eye size={20} />
              </div>
              <h2 className="vm-editorial-title">VISION</h2>
            </div>
            <div className="vm-editorial-divider" aria-hidden="true" />
            <p className="vm-editorial-desc">
              Educate, Empower and Inspire to build a truly transformational, self-sufficient and valuable Human capital and thereby achieve holistic and equitable socio-economic development.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default VisionMissionPage;
