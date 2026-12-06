import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowUpRight, HiArrowDownRight } from 'react-icons/hi2';
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa6';
import { SiShopify, SiReact } from 'react-icons/si';
import MagneticButton from './MagneticButton';
import { ProfileInfo } from '../data/DataPortfolio';
import '../styles/Header.css';

const codeTabs = [
  {
    id: 'shopify',
    label: 'featured-product.liquid',
    badge: 'Shopify OS 2.0',
    icon: SiShopify,
    lines: [
      '{% comment %} Custom OS 2.0 Storefront Section {% endcomment %}',
      '<section class="product-showcase" data-section="{{ section.id }}">',
      '  <h2>{{ section.settings.heading | escape }}</h2>',
      '  {% for block in section.blocks %}',
      '    {% render "card-product", product: block.settings.item %}',
      '  {% endfor %}',
      '</section>',
    ],
  },
  {
    id: 'frontend',
    label: 'InteractiveHero.jsx',
    badge: 'React + Motion',
    icon: SiReact,
    lines: [
      '// Expressive UI & fluid micro-interactions',
      'export function DigitalExperience({ brand }) {',
      '  return (',
      '    <MotionConfig reducedMotion="user">',
      '      <StorefrontCraft brand={brand} speed="optimal" />',
      '    </MotionConfig>',
      '  );',
      '}',
    ],
  },
];

const headlineLines = ['Building Digital', 'Experiences Through', 'Code & Creativity.'];

function Header() {
  const [activeTab, setActiveTab] = useState('shopify');
  const activeSnippet = codeTabs.find((t) => t.id === activeTab) || codeTabs[0];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section">
      {/* Subtle Background Architectural Grid */}
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-ambient-glow" aria-hidden="true" />

      <div className="container hero-container">
        {/* Top Eyebrow Row */}
        <motion.div
          className="hero-eyebrow-row"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="availability-pill">
            <span className="availability-dot" />
            <span>{ProfileInfo.availability}</span>
          </div>

          <div className="hero-role-tag">
            <span>Web Developer</span>
          </div>
        </motion.div>

        {/* Main Asymmetrical Editorial Grid */}
        <div className="hero-main-grid">
          {/* Left Column: Expressive Typography + CTAs */}
          <div className="hero-copy-col">
            <h1 className="hero-headline">
              {headlineLines.map((line, index) => (
                <span key={line} className="headline-mask">
                  <motion.span
                    className={`headline-line ${index === 2 ? 'is-accented' : ''}`}
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.1 + index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {index === 2 ? (
                      <>
                        Code <span className="headline-amp">&amp;</span>{' '}
                        <span className="headline-highlight">Creativity.</span>
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              {ProfileInfo.heroSummary}
            </motion.p>

            <motion.div
              className="hero-cta-group"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
            >
              <MagneticButton
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="btn btn-primary"
              >
                <span>Explore My Work</span>
                <HiArrowDownRight className="btn-icon" size={17} />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="btn btn-outline"
              >
                <span>Let&apos;s Talk</span>
                <HiArrowUpRight className="btn-icon" size={17} />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Interactive Craftsmanship Showcase */}
          <motion.div
            className="hero-visual-col"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="craft-window">
              {/* Interactive Tab Header */}
              <div className="craft-window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="craft-tabs" role="tablist" aria-label="Code discipline preview">
                  {codeTabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`craft-tab-btn ${active ? 'is-active' : ''}`}
                      >
                        <Icon size={13} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Code Surface */}
              <div className="craft-code-body">
                <div className="craft-badge-row">
                  <span className="mono-label">{activeSnippet.badge}</span>
                  <span className="craft-live-pill">LIVE ARCHITECTURE</span>
                </div>
                <pre className="craft-pre">
                  <code>
                    {activeSnippet.lines.map((line, i) => (
                      <div key={`${activeSnippet.id}-${i}`} className="code-line">
                        <span className="code-ln">{String(i + 1).padStart(2, '0')}</span>
                        <span className="code-txt">{line}</span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>

              {/* Developer Identity Footer inside Card */}
              <div className="craft-profile-strip">
                <div className="craft-avatar-group">
                  <img
                    src={ProfileInfo.avatar}
                    alt={ProfileInfo.name}
                    className="craft-avatar"
                    width="44"
                    height="44"
                  />
                  <div>
                    <div className="craft-name">{ProfileInfo.name}</div>
                    <div className="craft-loc">{ProfileInfo.location}</div>
                  </div>
                </div>
                <div className="craft-socials">
                  <a
                    href={ProfileInfo.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub Profile"
                  >
                    <FaGithub size={16} />
                  </a>
                  <a
                    href={ProfileInfo.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedinIn size={16} />
                  </a>
                  <a
                    href={ProfileInfo.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram Profile"
                  >
                    <FaInstagram size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Discipline Strip */}
        <motion.div
          className="hero-bottom-strip"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.65 }}
        >
          <div className="strip-item">
            <span className="mono-label">01 / DISCIPLINE</span>
            <span>Interactive Frontend Architecture</span>
          </div>
          <div className="strip-item">
            <span className="mono-label">02 / E-COMMERCE</span>
            <span>Shopify Liquid &amp; Online Store 2.0</span>
          </div>
          <div className="strip-item">
            <span className="mono-label">03 / BACKGROUND</span>
            <span>{ProfileInfo.education}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Header;
