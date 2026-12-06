import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiArrowUpRight } from 'react-icons/hi2';
import { FaGithub } from 'react-icons/fa6';
import { PortfolioList } from '../data/DataPortfolio';
import ProjectVisualPreview from '../components/ProjectVisualPreview';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/DetailPortfolio.css';
import '../styles/Portfolio.css';

function DetailPortFolio() {
  const { id } = useParams();
  const projectIndex = PortfolioList.findIndex((item) => item.id === id);
  const data = PortfolioList[projectIndex];
  const [selectedImg, setSelectedImg] = useState(0);

  if (!data) {
    return <Navigate to="/PageNotFound" replace />;
  }

  const nextProject = PortfolioList[(projectIndex + 1) % PortfolioList.length];
  const gallery = data.gallery || [];
  const hasGallery = gallery.length > 0;

  return (
    <>
      <Navbar />
      <motion.main
        className="detail-page"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container">
          {/* Top Breadcrumb */}
          <div className="detail-topbar">
            <Link to="/#projects" className="back-link">
              <HiArrowLeft size={16} />
              <span>Back to Selected Work</span>
            </Link>
            <span className="mono-label">
              CASE STUDY {data.number} / 0{PortfolioList.length}
            </span>
          </div>

          {/* Header */}
          <header className="detail-header">
            <div className="detail-meta-pills">
              <span className="detail-year-pill">{data.year}</span>
              <span className="mono-label">{data.category}</span>
            </div>
            <h1>{data.title}</h1>
            <p className="detail-subtitle">{data.subtitle}</p>
          </header>

          {/* Interactive Screenshot or Architectural Showcase */}
          <div className="detail-hero-showcase">
            <div className="detail-main-image-wrap">
              {hasGallery ? (
                <img
                  src={gallery[selectedImg] || data.Image}
                  alt={`${data.title} preview ${selectedImg + 1}`}
                  className="detail-main-img"
                />
              ) : (
                <div className="detail-arch-wrap">
                  <ProjectVisualPreview project={data} />
                </div>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="detail-thumbs" role="tablist" aria-label="Project screenshots">
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImg(idx)}
                    className={`detail-thumb-btn ${selectedImg === idx ? 'is-active' : ''}`}
                    aria-label={`Select screenshot ${idx + 1}`}
                  >
                    <img src={imgSrc} alt={`Thumbnail ${idx + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Case Study Breakdown Grid */}
          <div className="detail-content-grid">
            <aside className="detail-sidebar">
              <div className="sidebar-block">
                <span className="mono-label">Tech Stack</span>
                <div className="detail-tech-list">
                  {data.technologies.map((tech) => (
                    <span key={tech} className="detail-tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {data.previewMetrics && (
                <div className="sidebar-block">
                  <span className="mono-label">Architecture Specs</span>
                  <div className="detail-specs-list">
                    {data.previewMetrics.map((m) => (
                      <div key={m.label} className="detail-spec-item">
                        <span>{m.label}</span>
                        <strong>{m.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="sidebar-block">
                <span className="mono-label">Source &amp; Profile</span>
                {data.repoUrl && (
                  <a
                    href={data.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary detail-repo-btn"
                  >
                    <FaGithub size={16} />
                    <span>Explore on GitHub</span>
                    <HiArrowUpRight className="btn-icon" size={15} />
                  </a>
                )}
              </div>
            </aside>

            <div className="detail-body">
              <div className="detail-section-item">
                <h2>Project Overview</h2>
                <p>{data.summary}</p>
              </div>

              <div className="detail-section-item">
                <h2>Role &amp; Engineering Contribution</h2>
                <p>{data.contribution}</p>
              </div>

              {data.highlights && (
                <div className="detail-section-item">
                  <h2>Key Deliverables &amp; Features</h2>
                  <ul className="detail-highlights-list">
                    {data.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="detail-next-banner">
            <span className="mono-label">NEXT PROJECT</span>
            <Link
              to={`/portfolio/${nextProject.id}`}
              onClick={() => setSelectedImg(0)}
              className="next-project-link"
            >
              <span>{nextProject.title}</span>
              <HiArrowUpRight size={28} />
            </Link>
          </div>
        </div>
      </motion.main>
      <Footer />
    </>
  );
}

export default DetailPortFolio;
