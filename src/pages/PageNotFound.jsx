import { Link } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi2';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function PageNotFound() {
  return (
    <>
      <Navbar />
      <main className="not-found-page">
        <div className="container not-found-inner">
          <span className="mono-label">ERROR 404</span>
          <h1>Page not found.</h1>
          <p>
            The page or project URL you are looking for does not exist or may have been moved.
          </p>
          <Link to="/" className="btn btn-primary">
            <HiArrowLeft size={16} />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default PageNotFound;
