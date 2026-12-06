import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineClipboardDocument,
  HiOutlineCheck,
  HiArrowUpRight,
  HiOutlineEnvelope,
} from 'react-icons/hi2';
import { FaLinkedinIn, FaGithub, FaWhatsapp, FaInstagram, FaFacebookF } from 'react-icons/fa6';
import MagneticButton from './MagneticButton';
import { ProfileInfo } from '../data/DataPortfolio';
import '../styles/Contact.css';

const socialChannels = [
  {
    label: 'LinkedIn',
    handle: 'ahmad-fahlepi',
    href: ProfileInfo.socials.linkedin,
    icon: FaLinkedinIn,
  },
  {
    label: 'GitHub',
    handle: '@lepleplep01',
    href: ProfileInfo.socials.github,
    icon: FaGithub,
  },
  {
    label: 'WhatsApp',
    handle: ProfileInfo.whatsapp,
    href: ProfileInfo.whatsappLink,
    icon: FaWhatsapp,
  },
  {
    label: 'Instagram',
    handle: '@inilepi_',
    href: ProfileInfo.socials.instagram,
    icon: FaInstagram,
  },
  {
    label: 'Facebook',
    handle: 'Ahmad Fahlepi',
    href: ProfileInfo.socials.facebook,
    icon: FaFacebookF,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ProfileInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${ProfileInfo.email}`;
    }
  };

  return (
    <section id="contact" className="section-block contact-section">
      <div className="container">
        <motion.div
          className="contact-banner"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-top-meta">
            <div className="section-index">
              <span className="section-index-dot" />
              <span>05 / Start a Conversation</span>
            </div>
            <div className="availability-pill">
              <span className="availability-dot" />
              <span>{ProfileInfo.availability}</span>
            </div>
          </div>

          <h2 className="contact-headline">
            Have a project in mind?{' '}
            <span className="contact-headline-accent">Let&apos;s build something great.</span>
          </h2>

          <p className="contact-lead">
            Whether you need a custom Shopify Online Store 2.0 theme, bespoke Liquid sections, or a
            responsive React frontend — feel free to reach out for freelance projects or full-time
            opportunities.
          </p>

          {/* Direct Email & Copy CTA Row */}
          <div className="contact-cta-row">
            <MagneticButton
              href={`mailto:${ProfileInfo.email}?subject=Project%20Inquiry%20—%20Ahmad%20Fahlepi`}
              className="btn btn-accent"
            >
              <HiOutlineEnvelope size={18} />
              <span>Send an Email</span>
              <HiArrowUpRight className="btn-icon" size={16} />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`copy-email-btn ${copied ? 'is-copied' : ''}`}
              aria-live="polite"
            >
              <span className="copy-email-address">{ProfileInfo.email}</span>
              <span className="copy-email-status">
                {copied ? (
                  <>
                    <HiOutlineCheck size={16} />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <HiOutlineClipboardDocument size={16} />
                    <span>Copy Email</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Verified Social & Contact Directory */}
          <div className="contact-channels-grid">
            {socialChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="channel-card"
                >
                  <div className="channel-card-top">
                    <span className="channel-icon">
                      <Icon size={17} />
                    </span>
                    <HiArrowUpRight className="channel-arrow" size={16} />
                  </div>
                  <div className="channel-card-bottom">
                    <span className="channel-label">{channel.label}</span>
                    <span className="channel-handle">{channel.handle}</span>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="contact-location-bar">
            <span className="mono-label">LOCATION</span>
            <span>{ProfileInfo.address}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
