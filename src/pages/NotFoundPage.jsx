import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home } from 'lucide-react';

function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <div className="empty-state" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: 'var(--space-4)' }}>
        404
      </h1>
      <h2 className="empty-state__title">Page introuvable</h2>
      <p className="empty-state__text">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link to="/" className="btn btn--primary btn--lg">
        <Home size={18} />
        {t('nav.home')}
      </Link>
    </div>
  );
}

export default NotFoundPage;
