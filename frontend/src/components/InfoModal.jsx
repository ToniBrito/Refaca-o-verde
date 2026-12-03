import React, { useState } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { 
  X, 
  Leaf, 
  HelpCircle, 
  Building2, 
  Users, 
  ExternalLink, 
  ChevronDown, 
  ChevronUp, 
  TreePine, 
  Globe2, 
  ShieldCheck, 
  Flame, 
  Droplets,
  HeartHandshake,
  BookOpen,
  UserCheck,
  GraduationCap
} from 'lucide-react';
import authorImg from '../assets/author.jpg';

export default function InfoModal({ activeModal, onClose }) {
  const { t } = useTranslation();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  if (!activeModal) return null;

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index);
  };

  const faqs = t('modal.faq.items', { returnObjects: true });
  const organizations = t('modal.orgs.items', { returnObjects: true });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-box">
            {activeModal === 'about' && <Users className="modal-icon text-emerald" size={24} />}
            {activeModal === 'orgs' && <Building2 className="modal-icon text-emerald" size={24} />}
            {activeModal === 'faq' && <HelpCircle className="modal-icon text-emerald" size={24} />}
            <div>
              <h2 className="modal-title">
                {activeModal === 'about' && t('modal.titles.about')}
                {activeModal === 'orgs' && t('modal.titles.orgs')}
                {activeModal === 'faq' && t('modal.titles.faq')}
              </h2>
              <p className="modal-subtitle">
                {activeModal === 'about' && t('modal.subtitles.about')}
                {activeModal === 'orgs' && t('modal.subtitles.orgs')}
                {activeModal === 'faq' && t('modal.subtitles.faq')}
              </p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label={t('modal.closeAria')}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body custom-scrollbar">
          {/* 1. QUEM SOMOS / SOBRE */}
          {activeModal === 'about' && (
            <div className="modal-about-content">
              {/* Responsável Técnico do Site */}
              <div className="about-author-card">
                <div className="author-photo-wrapper">
                  <img 
                    src={authorImg} 
                    alt={t('modal.about.authorAlt')} 
                    className="author-avatar-img"
                  />
                  <div className="author-verified-badge" title={t('modal.about.authorBadgeTitle')}>
                    <UserCheck size={14} />
                  </div>
                </div>
                <div className="author-details">
                  <div className="author-header-tag">
                    <GraduationCap size={15} className="text-emerald" />
                    <span>{t('modal.about.authorRole')}</span>
                  </div>
                  <p className="author-bio-text">
                    <Trans i18nKey="modal.about.authorBio" components={{ strong: <strong /> }} />
                  </p>
                </div>
              </div>

              <div className="about-hero-card">
                <div className="hero-icon-circle">
                  <Leaf size={30} />
                </div>
                <div>
                  <h3 className="hero-title">{t('modal.about.missionTitle')}</h3>
                  <p className="hero-text">
                    <Trans i18nKey="modal.about.missionText" components={{ strong: <strong /> }} />
                  </p>
                </div>
              </div>

              <div className="about-pillars-grid">
                <div className="about-pillar-card">
                  <div className="pillar-header">
                    <Globe2 className="text-emerald" size={20} />
                    <h4>{t('modal.about.pillars.territorial.title')}</h4>
                  </div>
                  <p>{t('modal.about.pillars.territorial.desc')}</p>
                </div>

                <div className="about-pillar-card">
                  <div className="pillar-header">
                    <Flame className="text-orange" size={20} />
                    <h4>{t('modal.about.pillars.degradation.title')}</h4>
                  </div>
                  <p>{t('modal.about.pillars.degradation.desc')}</p>
                </div>

                <div className="about-pillar-card">
                  <div className="pillar-header">
                    <TreePine className="text-emerald" size={20} />
                    <h4>{t('modal.about.pillars.species.title')}</h4>
                  </div>
                  <p>{t('modal.about.pillars.species.desc')}</p>
                </div>

                <div className="about-pillar-card">
                  <div className="pillar-header">
                    <HeartHandshake className="text-blue" size={20} />
                    <h4>{t('modal.about.pillars.openAccess.title')}</h4>
                  </div>
                  <p>{t('modal.about.pillars.openAccess.desc')}</p>
                </div>
              </div>
            </div>
          )}

          {/* 2. ÓRGÃOS E ENTIDADES */}
          {activeModal === 'orgs' && (
            <div className="modal-orgs-content">
              <div className="orgs-alert-box">
                <ShieldCheck size={22} className="text-emerald" />
                <p>{t('modal.orgs.intro')}</p>
              </div>

              <div className="orgs-grid">
                {organizations.map((org, idx) => (
                  <div key={idx} className="org-card">
                    <div className="org-card-top">
                      <span className={`org-badge ${org.tag === 'Federal' ? 'badge-federal' : (org.tag === 'ONG / Sociedade' || org.tag === 'NGO / Society') ? 'badge-ong' : 'badge-network'}`}>
                        {org.tag}
                      </span>
                      <a href={org.link} target="_blank" rel="noopener noreferrer" className="org-link-btn" title={t('modal.orgs.accessTitle')}>
                        <span>{t('modal.orgs.access')}</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                    <h4 className="org-name">{org.name}</h4>
                    <span className="org-category">{org.category}</span>
                    <p className="org-desc">{org.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. DÚVIDAS FREQUENTES (FAQ) */}
          {activeModal === 'faq' && (
            <div className="modal-faq-content">
              <div className="faq-intro">
                <BookOpen size={20} className="text-emerald" />
                <span>{t('modal.faq.intro')}</span>
              </div>

              <div className="faq-accordion-list">
                {faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={index} className={`faq-accordion-item ${isOpen ? 'open' : ''}`}>
                      <button className="faq-question-btn" onClick={() => toggleFaq(index)}>
                        <span className="faq-question-text">{faq.q}</span>
                        {isOpen ? <ChevronUp size={18} className="text-emerald" /> : <ChevronDown size={18} />}
                      </button>
                      {isOpen && (
                        <div className="faq-answer-box">
                          <p>{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          <span className="modal-footer-note">{t('modal.footerNote')}</span>
          <button className="btn-close-modal" onClick={onClose}>
            {t('modal.close')}
          </button>
        </div>
      </div>
    </div>
  );
}
