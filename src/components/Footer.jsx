import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HiArrowUp } from 'react-icons/hi2';
import { ProfileInfo } from '../data/DataPortfolio';
import '../styles/Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="footer-wordmark">
              <span className="brand-mark">AF</span>
              <span>{ProfileInfo.name}</span>
            </Link>
            <p className="footer-tagline">
              Web Developer crafting modern, responsive, and interactive web applications &amp; digital experiences.
            </p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <span className="mono-label">Sitemap</span>
              <ul>
                <li>
                  <a href="/#about" onClick={(e) => handleNav(e, 'about')}>
                    About
                  </a>
                </li>
                <li>
                  <a href="/#skills" onClick={(e) => handleNav(e, 'skills')}>
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="/#projects" onClick={(e) => handleNav(e, 'projects')}>
                    Selected Work
                  </a>
                </li>
                <li>
                  <a href="/#experience" onClick={(e) => handleNav(e, 'experience')}>
                    Experience
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="mono-label">Connect</span>
              <ul>
                <li>
                  <a href={ProfileInfo.socials.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={ProfileInfo.socials.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={ProfileInfo.socials.instagram} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={ProfileInfo.whatsappLink} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {currentYear} {ProfileInfo.name}. Engineered in Bandung, Indonesia.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="back-to-top-btn"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <span className="back-top-circle">
              <HiArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
