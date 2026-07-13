import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Camera, Globe, MessageCircle } from 'lucide-react';

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div>
            <Link to="/" className="navbar__logo" style={{ fontSize: '1.5rem', color: 'var(--color-text-inverse)' }}>
              LOVINA SKIN
            </Link>
            <p className="footer__brand-desc">
              {t('footer.aboutText')}
            </p>
            <div className="footer__social" style={{ marginTop: 'var(--space-6)' }}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Camera size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Globe size={18} />
              </a>
              <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer__title">{t('footer.quickLinks')}</h4>
            <nav>
              <Link to="/" className="footer__link">{t('nav.home')}</Link>
              <Link to="/shop" className="footer__link">{t('nav.shop')}</Link>
              <Link to="/blog" className="footer__link">{t('nav.blog')}</Link>
              <Link to="/account" className="footer__link">{t('nav.account')}</Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="footer__title">{t('footer.customerService')}</h4>
            <nav>
              <Link to="/faq" className="footer__link">{t('footer.faq')}</Link>
              <Link to="/shipping" className="footer__link">{t('footer.shippingPolicy')}</Link>
              <Link to="/returns" className="footer__link">{t('footer.returnPolicy')}</Link>
              <Link to="/contact" className="footer__link">{t('footer.contact')}</Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="footer__title">{t('footer.about')}</h4>
            <nav>
              <Link to="/terms" className="footer__link">{t('footer.terms')}</Link>
              <Link to="/privacy" className="footer__link">{t('footer.privacy')}</Link>
            </nav>
          </div>
        </div>

        <div className="footer__bottom">
          <span>{t('footer.rights')}</span>
          <span>{t('footer.madeIn')}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
