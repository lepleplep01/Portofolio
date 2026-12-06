import PropTypes from 'prop-types';
import { FaShopify, FaReact } from 'react-icons/fa6';

function ProjectVisualPreview({ project }) {
  if (project.visualType === 'shopify-preview') {
    return (
      <div className="arch-preview arch-shopify">
        <div className="arch-preview-grid">
          <div className="arch-store-card">
            <div className="arch-card-head">
              <span className="arch-pill-lime">
                <FaShopify size={13} /> Dawn OS 2.0
              </span>
              <span className="arch-mono">section/custom-featured.liquid</span>
            </div>
            <div className="arch-store-wireframe">
              <div className="wire-hero-box">
                <span className="wire-tag">CUSTOM LIQUID SECTION</span>
                <h4>Dynamic Collection &amp; Cart Drawer</h4>
                <div className="wire-cta-row">
                  <span className="wire-btn-solid">Add to Cart • Liquid</span>
                  <span className="wire-btn-ghost">Checkout Flow</span>
                </div>
              </div>
              <div className="wire-products-row">
                <div className="wire-prod-item">
                  <div className="wire-prod-thumb" />
                  <span>Product Block 01</span>
                </div>
                <div className="wire-prod-item">
                  <div className="wire-prod-thumb" />
                  <span>Snippet Render</span>
                </div>
                <div className="wire-prod-item">
                  <div className="wire-prod-thumb" />
                  <span>JSON Template</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === 'react-preview') {
    return (
      <div className="arch-preview arch-react">
        <div className="arch-store-card">
          <div className="arch-card-head">
            <span className="arch-pill-lime">
              <FaReact size={13} /> React.js + SRBAC
            </span>
            <span className="arch-mono">api/v1/transactions • 200 OK</span>
          </div>

          <div className="arch-react-layout">
            <div className="arch-role-bar">
              <span className="role-chip is-on">Role: Admin</span>
              <span className="role-chip">Master CRUD</span>
              <span className="role-chip">Transactions</span>
            </div>

            <div className="arch-kpi-bars">
              <div className="kpi-mini-card">
                <span className="arch-mono">ACCESS CONTROL</span>
                <strong>SRBAC Active</strong>
              </div>
              <div className="kpi-mini-card">
                <span className="arch-mono">DATA LAYER</span>
                <strong>REST API Sync</strong>
              </div>
            </div>

            <div className="arch-chart-bars" aria-hidden="true">
              <span style={{ height: '42%' }} />
              <span style={{ height: '68%' }} />
              <span style={{ height: '54%' }} />
              <span style={{ height: '88%' }} className="bar-accent" />
              <span style={{ height: '74%' }} />
              <span style={{ height: '95%' }} className="bar-accent" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={project.Image}
      alt={project.title}
      loading="lazy"
      className="project-screenshot"
    />
  );
}

ProjectVisualPreview.propTypes = {
  project: PropTypes.shape({
    visualType: PropTypes.string,
    Image: PropTypes.string,
    title: PropTypes.string,
  }).isRequired,
};

export default ProjectVisualPreview;
