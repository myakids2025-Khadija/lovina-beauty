import { useTranslation } from 'react-i18next';

function AnnouncementBar() {
  const { t } = useTranslation();

  return (
    <div className="announcement-bar">
      <div className="announcement-bar__text">
        <span>✨ {t('announcement.freeShipping')}</span>
        <span>•</span>
        <span>📦 {t('announcement.cod')}</span>
        <span>•</span>
        <span>✨ {t('announcement.freeShipping')}</span>
        <span>•</span>
        <span>📦 {t('announcement.cod')}</span>
        <span>•</span>
        <span>✨ {t('announcement.freeShipping')}</span>
        <span>•</span>
        <span>📦 {t('announcement.cod')}</span>
      </div>
    </div>
  );
}

export default AnnouncementBar;
