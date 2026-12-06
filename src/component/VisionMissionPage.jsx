import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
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
          <h1
            style={{
              fontSize: 'clamp(0.78rem, 0.9vw, 0.88rem)',
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#0284c7',
              margin: 0,
            }}
          >
            MentorCrew — Mission &amp; Vision
          </h1>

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

          {/* ECOSYSTEM & INTERNAL LINKS */}
          <nav
            aria-label="Explore MentorCrew Ecosystem"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.65rem',
              paddingTop: '0.25rem',
            }}
          >
            <Link
              to="/products"
              style={{
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#0b1f3a',
                background: 'rgba(255, 255, 255, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                borderRadius: '999px',
                padding: '0.42rem 0.9rem',
                textDecoration: 'none',
              }}
            >
              Explore Products &amp; Services
            </Link>
            <Link
              to="/workshop"
              style={{
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#0b1f3a',
                background: 'rgba(255, 255, 255, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                borderRadius: '999px',
                padding: '0.42rem 0.9rem',
                textDecoration: 'none',
              }}
            >
              QA Automation with AI Workshop
            </Link>
            <a
              href="https://lnd.mentorcrew.co/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#0284c7',
                background: 'rgba(255, 255, 255, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                borderRadius: '999px',
                padding: '0.42rem 0.9rem',
                textDecoration: 'none',
              }}
            >
              MentorCrew L&amp;D Platform
            </a>
            <a
              href="https://tecruit.co/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '0.84rem',
                fontWeight: 700,
                color: '#0284c7',
                background: 'rgba(255, 255, 255, 0.78)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                borderRadius: '999px',
                padding: '0.42rem 0.9rem',
                textDecoration: 'none',
              }}
            >
              Tecruit Tech Staffing
            </a>
          </nav>
        </div>
      </main>
    </div>
  );
};

export default VisionMissionPage;
