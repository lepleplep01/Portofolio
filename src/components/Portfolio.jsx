import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowUpRight } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa6';
import { PortfolioList } from '../data/DataPortfolio';
import ProjectVisualPreview from './ProjectVisualPreview';
import '../styles/Portfolio.css';

function Portfolio() {
  return (
    <section id="projects" className="section-block projects-section">
      <div className="container">
        <div className="section-head">
          <div className="section-index">
            <span className="section-index-dot" />
            <span>03 / Selected Work</span>
          </div>
          <div className="section-title-group">
            <h2 className="section-title">Featured web, Shopify &amp; front-end projects.</h2>
            <p className="section-subtitle">
              Selected e-commerce storefronts, role-based React.js applications, and real-time
              monitoring platforms built across agency and engineering projects.
            </p>
          </div>
        </div>

        <div className="projects-showcase-list">
          {PortfolioList.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                className={`project-editorial-row ${isReversed ? 'is-reversed' : ''}`}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-90px' }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Visual Media Showcase */}
                <Link
                  to={`/portfolio/${project.id}`}
                  className="project-media-link"
                  aria-label={`View case study for ${project.title}`}
                >
                  <div className="project-browser-frame">
                    <div className="project-browser-top">
                      <div className="browser-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="browser-url mono-label">
                        {project.visualType === 'shopify-preview'
                          ? 'shopify-dawn-storefront.myshopify.com'
                          : project.visualType === 'react-preview'
                            ? 'srbac-dashboard.app/analytics'
                            : 'bms-telemetry.app/dashboard'}
                      </span>
                      <span className="browser-year mono-label">{project.year}</span>
                    </div>
                    <div className="project-image-viewport">
                      <ProjectVisualPreview project={project} />
                      <div className="project-hover-badge">
                        <span>View Case Study</span>
                        <HiArrowUpRight size={16} />
                      </div>
                    </div>
                  </div>
                </Link>

                {/* Editorial Details */}
                <div className="project-info-col">
                  <div className="project-meta-top">
                    <span className="project-num">{project.number}</span>
                    <span className="project-cat mono-label">{project.category}</span>
                  </div>

                  <h3 className="project-heading">
                    <Link to={`/portfolio/${project.id}`}>{project.title}</Link>
                  </h3>

                  <p className="project-summary">{project.summary}</p>

                  <div className="project-contribution-box">
                    <span className="mono-label">Role &amp; Contribution</span>
                    <p>{project.contribution}</p>
                  </div>

                  <ul className="project-tech-pills" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    <Link to={`/portfolio/${project.id}`} className="btn btn-primary">
                      <span>Project Details</span>
                      <HiArrowUpRight className="btn-icon" size={16} />
                    </Link>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline"
                      >
                        <FaGithub size={16} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
