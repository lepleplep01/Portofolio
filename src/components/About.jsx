import { motion } from 'framer-motion';
import {
  HiOutlineCodeBracket,
  HiOutlineShoppingBag,
  HiOutlineCpuChip,
  HiOutlineAcademicCap,
} from 'react-icons/hi2';
import { ProfileInfo, EducationList } from '../data/DataPortfolio';
import '../styles/About.css';

const pillars = [
  {
    icon: HiOutlineShoppingBag,
    title: 'Shopify Theme & Dawn Development',
    text: 'Custom Shopify storefronts engineered with Liquid, Dawn Theme sections, snippets, and templates tailored for seamless product, cart, and checkout experiences.',
  },
  {
    icon: HiOutlineCodeBracket,
    title: 'Front-End & React.js Applications',
    text: 'Responsive interfaces built with HTML, CSS, JavaScript, and React.js — featuring REST API integration, SRBAC permissions, CRUD workflows, and data charts.',
  },
  {
    icon: HiOutlineCpuChip,
    title: 'Troubleshooting & Systems Reliability',
    text: 'Strong diagnostic mindset shaped by real-world hardware/software troubleshooting, network configuration, and industrial telemetry monitoring.',
  },
];

function About() {
  return (
    <section id="about" className="section-block about-section">
      <div className="container">
        <div className="section-head">
          <div className="section-index">
            <span className="section-index-dot" />
            <span>01 / About Me</span>
          </div>
          <div className="section-title-group">
            <h2 className="section-title">
              E-commerce storefront craft backed by solid engineering fundamentals.
            </h2>
          </div>
        </div>

        <div className="about-editorial-grid">
          {/* Portrait Column */}
          <motion.div
            className="about-portrait-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="portrait-frame">
              <img
                src={ProfileInfo.avatar}
                alt={`${ProfileInfo.name} — Web Developer`}
                loading="lazy"
                className="portrait-img"
              />
              <div className="portrait-caption">
                <span className="mono-label">BASED IN</span>
                <span>{ProfileInfo.location}</span>
              </div>
            </div>

            <div className="about-metrics-list">
              {ProfileInfo.highlights.map((item) => (
                <div key={item.label} className="about-metric-row">
                  <span className="mono-label">{item.label}</span>
                  <div className="metric-val-wrap">
                    <strong>{item.value}</strong>
                    <span>{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Narrative, Pillars & Education Column */}
          <motion.div
            className="about-narrative-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about-paragraphs">
              {ProfileInfo.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'lead-paragraph' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about-pillars">
              <div className="pillars-header mono-label">Core Focus Areas</div>
              <div className="pillars-grid">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="pillar-item">
                      <div className="pillar-icon-box">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3>{pillar.title}</h3>
                        <p>{pillar.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Verified Academic Background */}
            <div className="about-education-block">
              <div className="pillars-header mono-label">Academic Background</div>
              <div className="education-list">
                {EducationList.map((edu) => (
                  <div key={edu.id} className="education-card">
                    <div className="edu-icon">
                      <HiOutlineAcademicCap size={20} />
                    </div>
                    <div className="edu-info">
                      <div className="edu-top-row">
                        <h4>{edu.institution}</h4>
                        <span className="edu-period mono-label">{edu.period}</span>
                      </div>
                      <p>{edu.degree}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
