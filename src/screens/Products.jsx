import React, { useEffect } from 'react';
import {
  GraduationCap,
  TrendingUp,
  Users,
  ArrowRight,
  CheckCircle2,
  Layers
} from 'lucide-react';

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
    <div className="products-page-wrapper">
      {/* SECTION 1: HERO & 3-COLUMN TILTED CARDS SHOWCASE */}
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

          {/* 3-COLUMN TILTED PRODUCT CARDS GRID */}
          <div className="products-cards-grid">
            {productsData.map((product) => {
              const IconComp = product.icon;
              return (
                <a
                  key={product.id}
                  href={product.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-tilted-card"
                  style={{ '--card-tilt': `${product.tiltDeg}deg` }}
                  aria-label={`${product.title} - ${product.ctaText}`}
                >
                  {/* Card Media Preview */}
                  <div className="card-media-wrapper">
                    <img
                      src={product.image}
                      alt={product.alt}
                      className="card-media-image"
                      loading="lazy"
                    />
                    <div className="card-media-overlay" aria-hidden="true" />
                  </div>

                  {/* Card Content */}
                  <div className="card-body">
                    <div className="card-category-row">
                      <span className="card-category-pill">
                        <IconComp size={13} className="category-icon" />
                        <span>{product.category}</span>
                      </span>
                    </div>

                    <h2 className="card-title">{product.title}</h2>
                    <p className="card-description">{product.description}</p>

                    <ul className="card-features-list">
                      {product.bullets.map((bullet, idx) => (
                        <li key={idx} className="card-feature-item">
                          <CheckCircle2 size={15} className="feature-check-icon" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="card-cta-footer">
                      <span className="card-cta-btn">
                        <span>{product.ctaText}</span>
                        <ArrowRight size={15} className="cta-arrow" />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCOPED COMPONENT STYLES */}
      <style jsx>{`
        .products-page-wrapper {
          min-height: 100vh;
          width: 100%;
          background: #ffffff;
          font-family: inherit;
          color: #102747;
          overflow-x: hidden;
        }

        /* Hero / Showcase Section */
        .products-showcase-hero {
          position: relative;
          width: 100%;
          padding-top: clamp(3.5rem, 6vw, 5.5rem);
          padding-bottom: clamp(4.5rem, 8vw, 7.5rem);
          padding-left: clamp(1.25rem, 4vw, 3rem);
          padding-right: clamp(1.25rem, 4vw, 3rem);
          background:
            radial-gradient(ellipse 60% 40% at 15% 15%, rgba(56, 189, 248, 0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 85% 85%, rgba(47, 224, 198, 0.07) 0%, transparent 60%),
            linear-gradient(180deg, #ddecf7 0%, #e6f1fa 35%, #f0f7fd 70%, #ffffff 100%);
          box-sizing: border-box;
        }

        .products-hero-container {
          max-width: 1320px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-sizing: border-box;
        }

        .products-header-block {
          width: 100%;
          max-width: 860px;
          text-align: center;
          margin-bottom: clamp(2.5rem, 4vw, 3.5rem);
        }

        .products-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 0.35rem 1.2rem;
          background: rgba(33, 150, 243, 0.08);
          border: 1px solid rgba(33, 150, 243, 0.22);
          border-radius: 9999px;
          color: #0284c7;
          font-weight: 700;
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          margin-bottom: 0.85rem;
        }

        .badge-icon {
          flex-shrink: 0;
        }

        .products-hero-heading {
          font-size: clamp(2.2rem, 3.6vw, 3.4rem);
          font-weight: 800;
          color: #102747;
          letter-spacing: -0.025em;
          line-height: 1.2;
          margin: 0 0 1rem;
        }

        .text-gradient {
          background: linear-gradient(135deg, #009FE3 0%, #00C5D8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline;
        }

        .products-hero-subtitle {
          font-size: clamp(1rem, 1.2vw, 1.2rem);
          color: #475569;
          line-height: 1.65;
          margin: 0 auto;
          max-width: 700px;
        }

        /* 3-Column Tilted Cards Grid */
        .products-cards-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(1.5rem, 2.4vw, 2.5rem);
          box-sizing: border-box;
          perspective: 1200px;
        }

        /* Individual Tilted Card (Native Anchor Link) */
        .product-tilted-card {
          --card-tilt: 0deg;
          display: flex;
          flex-direction: column;
          height: 100%;
          background: #ffffff;
          border: 1px solid rgba(2, 132, 199, 0.16);
          border-radius: 20px;
          overflow: hidden;
          text-decoration: none !important;
          color: inherit !important;
          cursor: pointer;
          transform-origin: center center;
          transform: perspective(1000px) rotate(var(--card-tilt));
          box-shadow:
            0 12px 30px -8px rgba(11, 31, 58, 0.08),
            0 4px 12px -2px rgba(2, 132, 199, 0.05);
          transition:
            transform 0.38s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.38s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.35s ease;
          will-change: transform, box-shadow;
          box-sizing: border-box;
        }

        .product-tilted-card:hover,
        .product-tilted-card:focus-visible {
          transform: perspective(1000px) rotate(0deg) translateY(-8px);
          border-color: rgba(2, 132, 199, 0.36);
          box-shadow:
            0 24px 48px -12px rgba(2, 132, 199, 0.24),
            0 8px 24px -4px rgba(11, 31, 58, 0.1);
          outline: none;
        }

        /* Media Container */
        .card-media-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 1672 / 941;
          overflow: hidden;
          background: linear-gradient(135deg, #eef6fd 0%, #d8ecf8 100%);
          border-bottom: 1px solid rgba(2, 132, 199, 0.1);
        }

        .card-media-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          user-select: none;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .product-tilted-card:hover .card-media-image {
          transform: scale(1.04);
        }

        .card-media-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, transparent 40%, rgba(2, 132, 199, 0.05) 100%);
          pointer-events: none;
        }

        /* Card Body */
        .card-body {
          padding: 1.5rem 1.6rem 1.6rem;
          display: flex;
          flex-direction: column;
          flex: 1;
          text-align: left;
          box-sizing: border-box;
        }

        .card-category-row {
          margin-bottom: 0.75rem;
        }

        .card-category-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.25rem 0.7rem;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #0284c7;
          background: rgba(2, 132, 199, 0.08);
          border: 1px solid rgba(2, 132, 199, 0.22);
          border-radius: 9999px;
        }

        .category-icon {
          color: #0284c7;
          flex-shrink: 0;
        }

        .card-title {
          font-size: 1.32rem;
          font-weight: 800;
          color: #0b1f3a;
          letter-spacing: -0.02em;
          line-height: 1.28;
          margin: 0 0 0.65rem;
          transition: color 0.25s ease;
        }

        .product-tilted-card:hover .card-title {
          color: #0284c7;
        }

        .card-description {
          font-size: 0.94rem;
          color: #475569;
          line-height: 1.64;
          margin: 0 0 1.25rem;
        }

        .card-features-list {
          list-style: none;
          padding: 0;
          margin: 0 0 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }

        .card-feature-item {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          font-size: 0.88rem;
          color: #334155;
          line-height: 1.5;
        }

        .feature-check-icon {
          color: #0284c7;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .card-cta-footer {
          margin-top: auto;
          padding-top: 0.25rem;
        }

        .card-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.15rem;
          font-size: 0.88rem;
          font-weight: 600;
          color: #0284c7;
          background: rgba(2, 132, 199, 0.08);
          border: 1px solid rgba(2, 132, 199, 0.24);
          border-radius: 9999px;
          transition:
            background 0.35s cubic-bezier(0.16, 1, 0.3, 1),
            color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
            border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .cta-arrow {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          color: inherit;
        }

        .product-tilted-card:hover .card-cta-btn {
          background: linear-gradient(135deg, #0284c7 0%, #00bcd4 100%);
          color: #ffffff;
          border-color: transparent;
          box-shadow: 0 6px 18px rgba(2, 132, 199, 0.32);
        }

        .product-tilted-card:hover .cta-arrow {
          transform: translateX(4px);
        }

        /* RESPONSIVE DESIGN */
        @media (max-width: 1024px) {
          .products-cards-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.75rem;
            max-width: 820px;
          }

          .product-tilted-card:nth-child(3) {
            grid-column: span 2;
            max-width: 440px;
            margin: 0 auto;
            width: 100%;
          }
        }

        @media (max-width: 680px) {
          .products-cards-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            max-width: 440px;
          }

          .product-tilted-card:nth-child(3) {
            grid-column: auto;
            max-width: 100%;
          }

          /* Disable tilt on mobile touch devices */
          .product-tilted-card {
            transform: none !important;
          }

          .product-tilted-card:hover,
          .product-tilted-card:focus-visible {
            transform: translateY(-4px) !important;
          }
        }

        /* Reduced Motion Accessibility */
        @media (prefers-reduced-motion: reduce) {
          .product-tilted-card,
          .card-media-image,
          .card-cta-btn,
          .cta-arrow {
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductScreen;
