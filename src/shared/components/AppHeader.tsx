import { useTranslation } from 'react-i18next';
import { pick, type Lang, type SiteConfig } from '../config';
import { useTheme, type ThemeChoice } from '../theme/theme';
import tools from '../tools.json';

const LANG_LABEL: Record<Lang, string> = { de: 'Deutsch', en: 'English', ru: 'Русский', ua: 'Українська' };

export interface AppHeaderProps {
  site: SiteConfig;
  /** extra buttons on the right, e.g. "Help" on the install page */
  actions?: React.ReactNode;
  /** called instead of switching the UI language in place, e.g. to open the page in that language (FAQ) */
  onLanguageChange?: (lang: Lang) => void;
}

/** Common header (G-01, G-02): tool switcher, language and theme selection. */
export function AppHeader({ site, actions, onLanguageChange }: AppHeaderProps) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Lang;
  const [theme, setTheme] = useTheme();
  return (
    <header className="wled-header border-bottom">
      <a className="visually-hidden-focusable" href="#main">
        {t('shell.skip')}
      </a>
      <div className="container d-flex flex-wrap align-items-center gap-2 py-2">
        <nav aria-label={t('shell.tools')} className="wled-tools">
          <ul className="nav nav-pills">
            {tools.map((tool) => (
              <li className="nav-item" key={tool.id}>
                <a
                  className={`nav-link${tool.id === site.tool ? ' active' : ''}`}
                  href={tool.url}
                  aria-current={tool.id === site.tool ? 'page' : undefined}
                >
                  {pick(tool.name, lang)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto d-flex gap-2 align-items-center">
          {actions}
          <label className="visually-hidden" htmlFor="wled-lang">
            {t('shell.language')}
          </label>
          <select
            id="wled-lang"
            className="form-select form-select-sm w-auto"
            value={lang}
            onChange={(e) => (onLanguageChange ? onLanguageChange(e.target.value as Lang) : void i18n.changeLanguage(e.target.value))}
          >
            {site.languages.map((l) => (
              <option key={l} value={l}>
                {LANG_LABEL[l]}
              </option>
            ))}
          </select>
          <label className="visually-hidden" htmlFor="wled-theme">
            {t('shell.theme')}
          </label>
          <select
            id="wled-theme"
            className="form-select form-select-sm w-auto"
            value={theme}
            onChange={(e) => setTheme(e.target.value as ThemeChoice)}
          >
            <option value="system">{t('shell.themeSystem')}</option>
            <option value="light">{t('shell.themeLight')}</option>
            <option value="dark">{t('shell.themeDark')}</option>
          </select>
        </div>
      </div>
    </header>
  );
}
