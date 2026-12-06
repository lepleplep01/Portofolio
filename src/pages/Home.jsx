import LoaderHome from '../components/LoaderHome';
import Navbar from '../components/Navbar';
import Header from '../components/Header';
import About from '../components/About';
import Skills from '../components/Skills';
import Portfolio from '../components/Portfolio';
import ExperienceSection from '../components/ExperienceSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

function Home() {
  return (
    <>
      <LoaderHome />
      <Navbar />
      <main>
        <Header />
        <About />
        <Skills />
        <Portfolio />
        <ExperienceSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default Home;
