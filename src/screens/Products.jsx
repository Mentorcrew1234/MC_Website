import React, { useEffect } from 'react';
import {
  GraduationCap,
  TrendingUp,
  Users,
  ArrowRight,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import ComingSoonSection from '../component/ComingSoonSection';

// Preserved product data — do not delete actual products, routes, or external websites
const productsData = [
  {
    id: 'product-01',
    number: '01',
    icon: GraduationCap,
    title: 'Courses and Services',
    category: 'Technical Education',
    description:
      'Build industry-ready talent through structured technical education, practical training, and expert mentorship bridging academia to industry expectations.',
    bullets: [
      'Industry-aligned technical and professional courses',
      'Hands-on projects and practical skill development',
      'Mentor-led learning and career guidance',
    ],
    ctaText: 'Explore Courses',
    ctaLink: 'https://lnd.mentorcrew.co/',
    isExternal: true,
    image: '/cources and services.png',
    alt: 'MentorCrew Courses and Services Platform',
    tiltDeg: -1.5,
  },
  {
    id: 'product-02',
    number: '02',
    icon: TrendingUp,
    title: 'Learning & Development',
    category: 'Talent Development',
    description:
      'Help organizations build high-performing teams through targeted upskilling, competency assessment, and measurable learning outcomes.',
    bullets: [
      'Workforce skill-gap identification and competency assessment',
      'Customized employee training and upskilling programs',
      'Learning progress tracking and performance insights',
    ],
    ctaText: 'Explore L&D Solutions',
    ctaLink: 'https://lnd.mentorcrew.co/',
    isExternal: true,
    image: '/l&D image.png',
    alt: 'MentorCrew Learning and Development Solutions',
    tiltDeg: 1.2,
  },
  {
    id: 'product-03',
    number: '03',
    icon: Users,
    title: 'Staffing Solutions',
    category: 'Talent Matching',
    description:
      'Connect organizations with capable, opportunity-ready talent through skills-based screening, precision matching, and workforce deployment.',
    bullets: [
      'Skills-based candidate screening and talent evaluation',
      'Talent matching aligned with role requirements',
      'Workforce placement and ongoing professional development',
    ],
    ctaText: 'Find Talent',
    ctaLink: 'https://tecruit.co/',
    isExternal: true,
    image: '/staffing.png',
    alt: 'MentorCrew Staffing and Talent Matching Platform',
    tiltDeg: -1.0,
  },
];

const ProductScreen = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="products-page-wrapper">
      {/* PREMIUM COMING SOON EXPERIENCE (COBALT SPRITE + SOMETHING IS COOKING) */}
      <ComingSoonSection />

      {/* =========================================================
          PRESERVED PREVIOUS 3-COLUMN PRODUCT CARDS GRID
          =========================================================
          Do not display the existing product card grid.
          Preserved for future restoration:

          // comment the existing Courses and Services card.
          // comment the Learning & Development card.
          // comment the Staffing Solutions card.
      ========================================================= */}
      {/*
      <section className="products-showcase-hero">
        <div className="products-hero-container">
          <div className="products-header-block">
            <span className="products-hero-badge">
              <Layers size={14} className="badge-icon" />
              OUR PRODUCTS & PLATFORMS
            </span>
            <h1 className="products-hero-heading">
              Integrated Solutions for <span className="text-gradient">Next-Gen Talent</span>
            </h1>
            <p className="products-hero-subtitle">
              Explore our modular platforms and talent intelligence suites built to empower educators,
              institutions, and modern enterprises.
            </p>
          </div>

          <div className="products-cards-grid">
            // comment the existing Courses and Services card.
            // product-01: Courses and Services (https://lnd.mentorcrew.co/)
            <a
              href="https://lnd.mentorcrew.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="product-tilted-card"
              style={{ '--card-tilt': '-1.5deg' }}
              aria-label="Courses and Services - Explore Courses"
            >
              <div className="card-media-wrapper">
                <img
                  src="/cources and services.png"
                  alt="MentorCrew Courses and Services Platform"
                  className="card-media-image"
                  loading="lazy"
                />
                <div className="card-media-overlay" aria-hidden="true" />
              </div>
              <div className="card-body">
                <div className="card-category-row">
                  <span className="card-category-pill">
                    <GraduationCap size={13} className="category-icon" />
                    <span>Technical Education</span>
                  </span>
                </div>
                <h2 className="card-title">Courses and Services</h2>
                <p className="card-description">
                  Build industry-ready talent through structured technical education, practical training, and expert mentorship bridging academia to industry expectations.
                </p>
                <ul className="card-features-list">
                  <li className="card-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" />
                    <span>Industry-aligned technical and professional courses</span>
                  </li>
                  <li className="card-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" />
                    <span>Hands-on projects and practical skill development</span>
                  </li>
                  <li className="card-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" />
                    <span>Mentor-led learning and career guidance</span>
                  </li>
                </ul>
                <div className="card-cta-footer">
                  <span className="card-cta-btn">
                    <span>Explore Courses</span>
                    <ArrowRight size={15} className="cta-arrow" />
                  </span>
                </div>
              </div>
            </a>

            // comment the Learning & Development card.
            // product-02: Learning & Development (https://lnd.mentorcrew.co/)
            <a
              href="https://lnd.mentorcrew.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="product-tilted-card"
              style={{ '--card-tilt': '1.2deg' }}
              aria-label="Learning & Development - Explore L&D Solutions"
            >
              <div className="card-media-wrapper">
                <img
                  src="/l&D image.png"
                  alt="MentorCrew Learning and Development Solutions"
                  className="card-media-image"
                  loading="lazy"
                />
                <div className="card-media-overlay" aria-hidden="true" />
              </div>
              <div className="card-body">
                <div className="card-category-row">
                  <span className="card-category-pill">
                    <TrendingUp size={13} className="category-icon" />
                    <span>Talent Development</span>
                  </span>
                </div>
                <h2 className="card-title">Learning & Development</h2>
                <p className="card-description">
                  Help organizations build high-performing teams through targeted upskilling, competency assessment, and measurable learning outcomes.
                </p>
                <ul className="card-features-list">
                  <li className="card-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" />
                    <span>Workforce skill-gap identification and competency assessment</span>
                  </li>
                  <li className="card-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" />
                    <span>Customized employee training and upskilling programs</span>
                  </li>
                  <li className="card-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" />
                    <span>Learning progress tracking and performance insights</span>
                  </li>
                </ul>
                <div className="card-cta-footer">
                  <span className="card-cta-btn">
                    <span>Explore L&D Solutions</span>
                    <ArrowRight size={15} className="cta-arrow" />
                  </span>
                </div>
              </div>
            </a>

            // comment the Staffing Solutions card.
            // product-03: Staffing Solutions (https://tecruit.co/)
            <a
              href="https://tecruit.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="product-tilted-card"
              style={{ '--card-tilt': '-1.0deg' }}
              aria-label="Staffing Solutions - Find Talent"
            >
              <div className="card-media-wrapper">
                <img
                  src="/staffing.png"
                  alt="MentorCrew Staffing and Talent Matching Platform"
                  className="card-media-image"
                  loading="lazy"
                />
                <div className="card-media-overlay" aria-hidden="true" />
              </div>
              <div className="card-body">
                <div className="card-category-row">
                  <span className="card-category-pill">
                    <Users size={13} className="category-icon" />
                    <span>Talent Matching</span>
                  </span>
                </div>
                <h2 className="card-title">Staffing Solutions</h2>
                <p className="card-description">
                  Connect organizations with capable, opportunity-ready talent through skills-based screening, precision matching, and workforce deployment.
                </p>
                <ul className="card-features-list">
                  <li className="card-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" />
                    <span>Skills-based candidate screening and talent evaluation</span>
                  </li>
                  <li className="card-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" />
                    <span>Talent matching aligned with role requirements</span>
                  </li>
                  <li className="card-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" />
                    <span>Workforce placement and ongoing professional development</span>
                  </li>
                </ul>
                <div className="card-cta-footer">
                  <span className="card-cta-btn">
                    <span>Find Talent</span>
                    <ArrowRight size={15} className="cta-arrow" />
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
      */}

      {/* BASE WRAPPER STYLES */}
      <style jsx>{`
        .products-page-wrapper {
          min-height: 100vh;
          width: 100%;
          background: #ffffff;
          font-family: inherit;
          color: #102747;
          overflow-x: hidden;
        }
      `}</style>
    </main>
  );
};

export default ProductScreen;
