import React from 'react';
import { useTranslation } from 'react-i18next';
import { Leaf, Users, Building2, HelpCircle } from 'lucide-react';

export default function Header({ 
  onOpenModal,
  activeModal 
}) {
  const { t } = useTranslation();

  return (
    <header className="main-navbar">
      <div className="navbar-container">
        {/* Logomarca */}
        <div className="brand-group">
          <div className="logo-icon-box">
            <Leaf className="logo-leaf" size={26} />
          </div>
          <div>
            <div className="brand-title">
              {t('header.brandName')} <span className="brand-badge">{t('header.brandBadge')}</span>
            </div>
            <p className="brand-tagline">
              {t('header.tagline')}
            </p>
          </div>
        </div>

        {/* Menu de Navegação Principal (Modais) */}
        <nav className="header-nav-menu">
          <button 
            className={`nav-menu-btn ${activeModal === 'about' ? 'active' : ''}`}
            onClick={() => onOpenModal('about')}
          >
            <Users size={16} />
            <span>{t('header.nav.about')}</span>
          </button>

          <button 
            className={`nav-menu-btn ${activeModal === 'orgs' ? 'active' : ''}`}
            onClick={() => onOpenModal('orgs')}
          >
            <Building2 size={16} />
            <span>{t('header.nav.orgs')}</span>
          </button>

          <button 
            className={`nav-menu-btn ${activeModal === 'faq' ? 'active' : ''}`}
            onClick={() => onOpenModal('faq')}
          >
            <HelpCircle size={16} />
            <span>{t('header.nav.faq')}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

