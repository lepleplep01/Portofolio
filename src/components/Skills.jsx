import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHtml5,
  FaJs,
  FaReact,
  FaShopify,
  FaLaravel,
  FaGithub,
  FaNetworkWired,
  FaMicrochip,
} from 'react-icons/fa6';
import { RiLayoutMasonryLine } from 'react-icons/ri';
import { TbApi } from 'react-icons/tb';
import { VscCode, VscJson, VscExtensions, VscPaintcan } from 'react-icons/vsc';
import { SkillCategories, SkillsList } from '../data/DataPortfolio';
import '../styles/Skills.css';

const iconMap = {
  html: FaHtml5,
  js: FaJs,
  react: FaReact,
  tailwind: RiLayoutMasonryLine,
  shopify: FaShopify,
  liquid: VscCode,
  os2: VscJson,
  sections: VscExtensions,
  theme: VscPaintcan,
  laravel: FaLaravel,
  github: FaGithub,
  api: TbApi,
  network: FaNetworkWired,
  hardware: FaMicrochip,
};

function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSkills =
    selectedCategory === 'all'
      ? SkillsList
      : SkillsList.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section-block skills-section">
      <div className="container">
        <div className="section-head">
          <div className="section-index">
            <span className="section-index-dot" />
            <span>02 / Skills &amp; Stack</span>
          </div>
          <div className="section-title-group">
            <h2 className="section-title">Shopify e-commerce, Front-End &amp; IT systems.</h2>
            <p className="section-subtitle">
              Verified capabilities spanning Shopify Dawn &amp; Liquid theme development, responsive
              React.js front-end engineering, API integration, and technical system operations.
            </p>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
          {SkillCategories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count =
              cat.id === 'all'
                ? SkillsList.length
                : SkillsList.filter((s) => s.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`skill-filter-tab ${isActive ? 'is-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    className="skill-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="skill-tab-label">{cat.label}</span>
                <span className="skill-tab-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Technology Grid */}
        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const IconComponent = iconMap[skill.iconKey] || VscCode;
              return (
                <motion.article
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 10 }}
                  transition={{ duration: 0.28, delay: idx * 0.025 }}
                  className="skill-card"
                >
                  <div className="skill-card-top">
                    <div className="skill-icon-wrap">
                      <IconComponent size={22} />
                    </div>
                    <span className="skill-tag mono-label">{skill.tag}</span>
                  </div>

                  <div className="skill-card-body">
                    <h3>{skill.name}</h3>
                    <p>{skill.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
