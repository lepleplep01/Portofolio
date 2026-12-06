import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { HiOutlineSun, HiOutlineMoon, HiArrowUpRight } from 'react-icons/hi2';
import { ProfileInfo } from '../data/DataPortfolio';
import '../styles/Navbar.css';

const navItems = [
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'projects', label: 'Work', href: '/#projects' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('af-theme') || 'light';
    }
    return 'light';
  });

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('af-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section on Home route
  useEffect(() => {
    if (location.pathname !== '/') {
      if (location.pathname.startsWith('/portfolio')) {
        setActiveSection('projects');
      } else if (location.pathname.startsWith('/experience')) {
        setActiveSection('experience');
      } else {
        setActiveSection('');
      }
      return;
    }

    const sectionIds = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
    const observers = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -50% 0px',
          threshold: 0,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleSectionNav = (e, sectionId) => {
    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `/#${sectionId}`);
    }
  };

  const handleLogoClick = (e) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
    }
  };

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <header className={`site-navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Brand Wordmark */}
          <Link to="/" onClick={handleLogoClick} className="navbar-brand" aria-label="Ahmad Fahlepi Home">
            <span className="brand-mark">AF</span>
            <span className="brand-text">
              <span className="brand-name">{ProfileInfo.shortName}</span>
              <span className="brand-dot" />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="navbar-links" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleSectionNav(e, item.id)}
                  className={`nav-link-item ${isActive ? 'is-active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="nav-active-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="nav-link-text">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Utilities: Availability, Theme Toggle & Mobile Trigger */}
          <div className="navbar-actions">
            <a
              href="/#contact"
              onClick={(e) => handleSectionNav(e, 'contact')}
              className="nav-status-badge"
              title={ProfileInfo.availability}
            >
              <span className="availability-dot" />
              <span className="nav-status-label">Available for work</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <HiOutlineMoon size={18} /> : <HiOutlineSun size={18} />}
            </button>

            <button
              type="button"
              className={`mobile-menu-trigger ${mobileOpen ? 'is-open' : ''}`}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="burger-line" />
              <span className="burger-line" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Interactive Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="container mobile-drawer-inner">
              <div className="mobile-drawer-label mono-label">Navigation</div>
              <ul className="mobile-nav-list">
                {navItems.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => handleSectionNav(e, item.id)}
                      className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                    >
                      <span className="mobile-nav-index">0{idx + 1}</span>
                      <span>{item.label}</span>
                      <HiArrowUpRight className="mobile-nav-arrow" />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mobile-drawer-footer">
                <div className="availability-pill">
                  <span className="availability-dot" />
                  <span>{ProfileInfo.availability}</span>
                </div>
                <div className="mobile-socials">
                  <a href={ProfileInfo.socials.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                  <a href={ProfileInfo.socials.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={`mailto:${ProfileInfo.email}`}>Email</a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
