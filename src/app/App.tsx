import { useTranslation } from 'react-i18next';
import { AppFooter, AppHeader, pick, RainbowTitle, type Lang } from '../shared';
import { site, titleColors } from './site';

/** Template demo page: shows the shared shell around an example content area. */
export function App() {
  const { t, i18n } = useTranslation();
  return (
    <>
      <AppHeader site={site} />
      <main id="main" className="container">
        <RainbowTitle text={pick(site.title, i18n.language as Lang)} colors={titleColors} />
        <p className="text-body-secondary">{t('app.subtitle')}</p>
        <div className="card mt-3">
          <div className="card-body">
            <h2 className="h5">{t('app.demoTitle')}</h2>
            <p className="mb-3">{t('app.demoText')}</p>
            <button type="button" className="btn btn-primary">
              {t('app.demoButton')}
            </button>
          </div>
        </div>
      </main>
      <AppFooter site={site} />
    </>
  );
}
