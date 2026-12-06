import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowLeft } from 'react-icons/hi2';
import Navbar from '../components/Navbar';
import ExperienceSection from '../components/ExperienceSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

function Experience() {
  return (
    <>
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container" style={{ paddingTop: '2rem' }}>
          <Link to="/" className="back-link">
            <HiArrowLeft size={16} />
            <span>Back to Portfolio Overview</span>
          </Link>
        </div>
        <ExperienceSection standalone />
        <Contact />
      </motion.main>
      <Footer />
    </>
  );
}

export default Experience;
