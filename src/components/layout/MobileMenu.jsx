import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

function MobileMenu({ isOpen, onClose }) {
  const { t } = useTranslation();

  return (
    <>
      <div
        className={`mobile-menu__overlay ${isOpen ? 'mobile-menu__overlay--visible' : ''}`}
        onClick={onClose}
      />
      <div className={`mobile-menu ${isOpen ? 'mobile-menu--open' : ''}`}>
        <div className="mobile-menu__header">
          <span className="navbar__logo">LOVINA SKIN</span>
          <button className="btn btn--icon" onClick={onClose} aria-label={t('common.close')}>
            <X size={24} />
          </button>
        </div>
        <nav className="mobile-menu__links">
          <Link to="/" className="mobile-menu__link" onClick={onClose}>
            {t('nav.home')}
          </Link>
          <Link to="/shop" className="mobile-menu__link" onClick={onClose}>
            {t('nav.shop')}
          </Link>
          <Link to="/blog" className="mobile-menu__link" onClick={onClose}>
            {t('nav.blog')}
          </Link>
          <Link to="/account" className="mobile-menu__link" onClick={onClose}>
            {t('nav.account')}
          </Link>
          <Link to="/cart" className="mobile-menu__link" onClick={onClose}>
            {t('nav.cart')}
          </Link>
        </nav>
      </div>
    </>
  );
}

export default MobileMenu;
