import type { ReactNode } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Copyright from '@theme-original/Footer/Copyright';
import type { Props } from '@theme/Footer/Copyright';
import pages from '@words/pages.json';
import { fill } from '../../../components/ecosystem/roster';
import { useWhere } from '../../../components/where';
import { LANGUAGES } from '../../../languages';

/** The footer's last line: the language button first, then who made it. The list opens without any script. */
export default function CopyrightWithLanguages(props: Props): ReactNode {
  const { path } = useWhere();
  const { currentLocale } = useDocusaurusContext().i18n;
  const reading = LANGUAGES.find(({ code }) => code === currentLocale)!;
  return (
    <div className="lq-last-line">
      <details className="lq-languages">
        <summary aria-label={fill(pages.site.language, { name: reading.name })}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c5 5.500 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18" /></svg>
          <span lang={reading.code}>{reading.name}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="lq-languages__open"><path d="M6 15l6-6 6 6" /></svg>
        </summary>
        <ul>
          {LANGUAGES.map(({ code, name, dir }) => (
            <li key={code}>
              <a href={`/${code === 'en' ? '' : `${code}/`}${path.slice(1)}`} lang={code} hrefLang={code} dir={dir} aria-current={code === currentLocale || undefined}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </details>
      <Copyright {...props} />
    </div>
  );
}
