import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowUpRight } from 'react-icons/hi2';
import { ExperienceList } from '../data/DataPortfolio';
import '../styles/ExperienceSection.css';

function ExperienceSection({ standalone = false }) {
  return (
    <section
      id="experience"
      className={`section-block experience-section ${standalone ? 'is-standalone' : ''}`}
    >
      <div className="container">
        <div className="section-head">
          <div className="section-index">
            <span className="section-index-dot" />
            <span>04 / Experience</span>
          </div>
          <div className="section-title-group">
            <h2 className="section-title">Professional roles &amp; project milestones.</h2>
            <p className="section-subtitle">
              Verified hands-on experience across web application development and structured
              corporate operations.
            </p>
          </div>
        </div>

        <div className="experience-timeline">
          {ExperienceList.map((exp, idx) => (
            <motion.article
              key={exp.id}
              className="exp-editorial-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Left Period & Meta */}
              <div className="exp-meta-col">
                <span className="exp-period">{exp.period}</span>
                <span className="exp-type mono-label">{exp.type}</span>
                <span className="exp-location">{exp.location}</span>
              </div>

              {/* Right Content */}
              <div className="exp-content-col">
                <div className="exp-header">
                  <h3>{exp.role}</h3>
                  <span className="exp-company">{exp.company}</span>
                </div>

                <p className="exp-desc">{exp.description}</p>

                <ul className="exp-Verify-list">
                  {exp.responsibilities.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="exp-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {!standalone && (
          <div className="exp-bottom-link">
            <Link to="/experience" className="btn btn-outline">
              <span>Open Dedicated Experience View</span>
              <HiArrowUpRight className="btn-icon" size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

ExperienceSection.propTypes = {
  standalone: PropTypes.bool,
};

export default ExperienceSection;
