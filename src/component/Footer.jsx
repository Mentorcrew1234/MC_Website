import { useState } from 'react';
import { Row, Col, Tooltip, Divider, Modal } from 'antd';
import {
  EnvironmentOutlined,
  PhoneOutlined,
  MailOutlined,
  LinkedinOutlined,
  YoutubeOutlined,
  InstagramOutlined,
  HomeOutlined,
  EyeOutlined,
  FileTextOutlined,
  SafetyOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [activeModal, setActiveModal] = useState(null);

  const policyContent = {
    terms: {
      title: 'Terms & Conditions',
      content: `Welcome to MentorCrew! By accessing or using our website (www.mentorcrew.co) and any services, content, or applications provided ("Platform"), you agree to comply with these Terms of Use.

Key Points:
- Users must be at least 18 years old or have parental/guardian consent if aged 13-18
- Registration requires accurate information
- Limited, non-exclusive license for personal, non-commercial use
- You are responsible for all content you post
- Payments processed via third-party gateways
- All content, logos, software owned by MentorCrew
- Platform provided "as is" without warranties

Contact: hello@mentorcrew.co`,
    },
    privacy: {
      title: 'Privacy Policy',
      content: `MentorCrew respects your privacy. This Policy explains how we collect, use, and protect your information.

Information We Collect:
- Personal Info: Name, email, payment details
- Usage Data: Pages visited, time spent, interactions
- Cookies & Tracking for analytics

How We Use Your Info:
- To provide and manage courses and services
- To send updates and promotions (with consent)
- To improve Platform performance

Data Security:
- We use appropriate security measures
- We do not sell your personal data
- Data shared only with trusted service providers

Your Rights:
- Access, correct, or delete personal information
- Opt-out of marketing communications`,
    },
    refund: {
      title: 'Refund & Return Policy',
      content: `MentorCrew aims to provide high-quality learning experiences.

Refund Policy:
- Refunds available only under specific conditions
- Content once accessed/downloaded cannot be refunded
- Submit requests via hello@mentorcrew.co

Important Notes:
- Users must adhere to assigned batch timings
- Changes in batch, schedule not permitted
- No refunds for dissatisfaction after course completion or missed classes
- Refunds processed via original payment method`,
    },
  };

  const linkStyle = {
    color: 'rgba(255, 255, 255, 0.65)',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'color 0.2s ease',
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    fontFamily: 'inherit',
    textAlign: 'left',
  };

  const rowItemStyle = {
    marginBottom: '14px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  };

  const iconWrapStyle = {
    width: '30px',
    height: '30px',
    borderRadius: '6px',
    background: 'rgba(24, 144, 255, 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#40a9ff',
    fontSize: '14px',
    flexShrink: 0,
    transition: 'background 0.2s ease, color 0.2s ease',
  };

  const socialIconStyle = {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'rgba(255, 255, 255, 0.75)',
    fontSize: '17px',
    textDecoration: 'none',
    background: 'transparent',
    transition: 'all 0.25s ease',
  };

  const headingStyle = {
    color: '#ffffff',
    marginBottom: '22px',
    fontSize: '15px',
    fontWeight: 600,
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  };

  const handleSocialEnter = (e, color) => {
    e.currentTarget.style.background = color;
    e.currentTarget.style.borderColor = color;
    e.currentTarget.style.color = '#ffffff';
    e.currentTarget.style.transform = 'translateY(-2px)';
  };

  const handleSocialLeave = (e) => {
    e.currentTarget.style.background = 'transparent';
    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.75)';
    e.currentTarget.style.transform = 'translateY(0)';
  };

  const handleLinkEnter = (e) => {
    e.currentTarget.style.color = '#40a9ff';
    const icon = e.currentTarget.parentElement?.querySelector('.footer-icon-wrap');
    if (icon) {
      icon.style.background = 'rgba(24, 144, 255, 0.22)';
      icon.style.color = '#69c0ff';
    }
  };

  const handleLinkLeave = (e) => {
    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.65)';
    const icon = e.currentTarget.parentElement?.querySelector('.footer-icon-wrap');
    if (icon) {
      icon.style.background = 'rgba(24, 144, 255, 0.12)';
      icon.style.color = '#40a9ff';
    }
  };

  return (
    <>
      <footer
        className="mentorcrew-footer"
        role="contentinfo"
        style={{
          width: '100%',
          backgroundColor: '#001426',
          color: '#ffffff',
          paddingTop: '64px',
          paddingBottom: '24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div
          className="footer-content-wrap"
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 24px',
            position: 'relative',
          }}
        >
          <Row gutter={[48, 36]}>
            {/* Column 1: MentorCrew Branding */}
            <Col xs={24} sm={12} md={7} lg={7}>
              <Link
                to="/"
                style={{
                  display: 'inline-block',
                  textDecoration: 'none',
                  marginBottom: '20px',
                  outline: 'none',
                }}
                aria-label="MentorCrew Home"
              >
                <img
                  src="/whiteLogo.png"
                  alt="MentorCrew Logo"
                  style={{
                    height: '60px',
                    width: 'auto',
                    maxWidth: '100%',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </Link>
              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.65)',
                  lineHeight: '1.7',
                  fontSize: '14px',
                  maxWidth: '280px',
                  marginBottom: '24px',
                }}
              >
                Empowering minds through mentorship and guidance. Connect with experienced mentors to accelerate your growth.
              </p>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <a
                  href="https://www.linkedin.com/company/mentorcrew-in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={socialIconStyle}
                  onMouseEnter={(e) => handleSocialEnter(e, '#0077b5')}
                  onMouseLeave={handleSocialLeave}
                  aria-label="LinkedIn"
                >
                  <LinkedinOutlined />
                </a>
                <a
                  href="https://www.youtube.com/@MentorCrew-co"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={socialIconStyle}
                  onMouseEnter={(e) => handleSocialEnter(e, '#ff0000')}
                  onMouseLeave={handleSocialLeave}
                  aria-label="YouTube"
                >
                  <YoutubeOutlined />
                </a>
                <a
                  href="https://www.instagram.com/mentorcrew.co?igsh=MWplZnNrZmYwOW5vMg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  style={socialIconStyle}
                  onMouseEnter={(e) => handleSocialEnter(e, '#e4405f')}
                  onMouseLeave={handleSocialLeave}
                  aria-label="Instagram"
                >
                  <InstagramOutlined />
                </a>
                <a
                  href="https://wa.me/917550066423"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={socialIconStyle}
                  onMouseEnter={(e) => handleSocialEnter(e, '#25D366')}
                  onMouseLeave={handleSocialLeave}
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp />
                </a>
              </div>
            </Col>

            {/* Column 2: QUICK LINKS */}
            <Col xs={24} sm={12} md={5} lg={5}>
              <h4 style={headingStyle}>QUICK LINKS</h4>

              <div style={rowItemStyle}>
                <span className="footer-icon-wrap" style={iconWrapStyle} aria-hidden="true">
                  <HomeOutlined />
                </span>
                <Link
                  to="/"
                  style={linkStyle}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  onMouseEnter={handleLinkEnter}
                  onMouseLeave={handleLinkLeave}
                >
                  Home
                </Link>
              </div>

              <div style={rowItemStyle}>
                <span className="footer-icon-wrap" style={iconWrapStyle} aria-hidden="true">
                  <EyeOutlined />
                </span>
                <Link
                  to="/vision-mission"
                  style={linkStyle}
                  onMouseEnter={handleLinkEnter}
                  onMouseLeave={handleLinkLeave}
                >
                  Mission & Vision
                </Link>
              </div>
            </Col>

            {/* Column 3: INFORMATION */}
            <Col xs={24} sm={12} md={6} lg={6}>
              <h4 style={headingStyle}>INFORMATION</h4>

              <Tooltip
                title={<div style={{ whiteSpace: 'pre-wrap', maxWidth: '400px' }}>{policyContent.terms.content}</div>}
                overlayStyle={{ maxWidth: '450px' }}
                placement="top"
              >
                <div
                  style={{ ...rowItemStyle, cursor: 'pointer' }}
                  onClick={() => setActiveModal('terms')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveModal('terms');
                    }
                  }}
                  aria-label="Open Terms & Conditions"
                >
                  <span className="footer-icon-wrap" style={iconWrapStyle} aria-hidden="true">
                    <FileTextOutlined />
                  </span>
                  <span
                    style={linkStyle}
                    onMouseEnter={handleLinkEnter}
                    onMouseLeave={handleLinkLeave}
                  >
                    Terms & Conditions
                  </span>
                </div>
              </Tooltip>

              <Tooltip
                title={<div style={{ whiteSpace: 'pre-wrap', maxWidth: '400px' }}>{policyContent.privacy.content}</div>}
                overlayStyle={{ maxWidth: '450px' }}
                placement="top"
              >
                <div
                  style={{ ...rowItemStyle, cursor: 'pointer' }}
                  onClick={() => setActiveModal('privacy')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveModal('privacy');
                    }
                  }}
                  aria-label="Open Privacy Policy"
                >
                  <span className="footer-icon-wrap" style={iconWrapStyle} aria-hidden="true">
                    <SafetyOutlined />
                  </span>
                  <span
                    style={linkStyle}
                    onMouseEnter={handleLinkEnter}
                    onMouseLeave={handleLinkLeave}
                  >
                    Privacy Policy
                  </span>
                </div>
              </Tooltip>

              <Tooltip
                title={<div style={{ whiteSpace: 'pre-wrap', maxWidth: '400px' }}>{policyContent.refund.content}</div>}
                overlayStyle={{ maxWidth: '450px' }}
                placement="top"
              >
                <div
                  style={{ ...rowItemStyle, cursor: 'pointer' }}
                  onClick={() => setActiveModal('refund')}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveModal('refund');
                    }
                  }}
                  aria-label="Open Refund & Return Policy"
                >
                  <span className="footer-icon-wrap" style={iconWrapStyle} aria-hidden="true">
                    <SyncOutlined />
                  </span>
                  <span
                    style={linkStyle}
                    onMouseEnter={handleLinkEnter}
                    onMouseLeave={handleLinkLeave}
                  >
                    Refund & Return Policy
                  </span>
                </div>
              </Tooltip>
            </Col>

            {/* Column 4: CONTACT US */}
            <Col xs={24} sm={12} md={6} lg={6}>
              <h4 style={headingStyle}>CONTACT US</h4>

              <div style={rowItemStyle}>
                <span className="footer-icon-wrap" style={iconWrapStyle} aria-hidden="true">
                  <EnvironmentOutlined />
                </span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Perungudi%2C+Chennai"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={linkStyle}
                  onMouseEnter={handleLinkEnter}
                  onMouseLeave={handleLinkLeave}
                  title="View MentorCrew on Google Maps"
                >
                  Perungudi, Chennai
                </a>
              </div>

              <div style={rowItemStyle}>
                <span className="footer-icon-wrap" style={iconWrapStyle} aria-hidden="true">
                  <PhoneOutlined />
                </span>
                <a
                  href="tel:+917550066423"
                  style={linkStyle}
                  onMouseEnter={handleLinkEnter}
                  onMouseLeave={handleLinkLeave}
                  title="Call MentorCrew"
                >
                  +91 7550066423
                </a>
              </div>

              <div style={rowItemStyle}>
                <span className="footer-icon-wrap" style={iconWrapStyle} aria-hidden="true">
                  <MailOutlined />
                </span>
                <a
                  href="mailto:hello@mentorcrew.co"
                  style={linkStyle}
                  onMouseEnter={handleLinkEnter}
                  onMouseLeave={handleLinkLeave}
                  title="Email MentorCrew"
                >
                  hello@mentorcrew.co
                </a>
              </div>
            </Col>
          </Row>

          <Divider style={{ borderColor: 'rgba(255, 255, 255, 0.08)', margin: '48px 0 20px' }} />

          <Row justify="center">
            <Col>
              <p style={{ color: 'rgba(255, 255, 255, 0.45)', margin: 0, fontSize: '13px', textAlign: 'center' }}>
                MentorCrew &copy; {currentYear}. All rights reserved.
              </p>
            </Col>
          </Row>
        </div>
      </footer>

      {/* Accessible Interactive Policy Modal */}
      <Modal
        title={
          <span style={{ color: '#ffffff', fontSize: '18px', fontWeight: 600 }}>
            {activeModal ? policyContent[activeModal].title : ''}
          </span>
        }
        open={!!activeModal}
        onCancel={() => setActiveModal(null)}
        footer={[
          <button
            key="close"
            onClick={() => setActiveModal(null)}
            style={{
              background: '#1890ff',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 20px',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: '14px',
            }}
          >
            Close
          </button>,
        ]}
        styles={{
          content: {
            backgroundColor: '#001a33',
            color: '#ffffff',
            border: '1px solid rgba(64, 169, 255, 0.25)',
            borderRadius: '12px',
          },
          header: {
            backgroundColor: '#001a33',
            color: '#ffffff',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '16px',
          },
          body: {
            color: 'rgba(255, 255, 255, 0.85)',
            maxHeight: '60vh',
            overflowY: 'auto',
            padding: '20px 0',
          },
          footer: {
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '16px',
          },
        }}
      >
        <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.7, fontSize: '14px' }}>
          {activeModal ? policyContent[activeModal].content : ''}
        </div>
      </Modal>
    </>
  );
};

export default Footer;