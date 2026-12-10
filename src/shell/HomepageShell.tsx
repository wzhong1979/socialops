import { lazy, Suspense, useLayoutEffect } from 'react';
import { LanguageProvider, useLanguage } from '../homepages/v1/i18n/LanguageContext';
import VersionSwitcherBar from './VersionSwitcherBar';
import { HOME_VERSIONS, useHomeVersion } from './useHomeVersion';
import './shell.css';

const homepages = {
  v1: lazy(() => import('../homepages/v1/App')),
  v2: lazy(() => import('../homepages/v2/App')),
  v3: lazy(() => import('../homepages/v3/App')),
};

function ShellContent() {
  const { version, selectVersion } = useHomeVersion();
  const { lang, t } = useLanguage();
  const Homepage = homepages[version];

  useLayoutEffect(() => {
    document.documentElement.dataset.homeVersion = version;
    document.documentElement.classList.toggle('dark', version === 'v1');
  }, [version]);

  useLayoutEffect(() => {
    document.title = version === 'v1'
      ? t('Matrix — 多平台社媒矩阵运营平台', 'Matrix — Multi-Platform Social Matrix Operations')
      : version === 'v3'
        ? t('Matrix Social Studio — 多平台社媒矩阵运营平台', 'Matrix Social Studio — Multi-Platform Social Matrix Operations')
        : t(`SocialOps — 首页 ${version} 尚未接入`, `SocialOps — Homepage ${version} not connected`);
  }, [version, lang]);

  return (
    <>
      <VersionSwitcherBar version={version} onSelect={selectVersion} />
      {HOME_VERSIONS.map(item => (
        <div key={item} id={`so-panel-${item}`} className="so-homepage-panel" data-home-version={item}
          role="tabpanel" aria-labelledby={`so-tab-${item}`} tabIndex={0} hidden={item !== version}>
          {item === version && (
            <Suspense fallback={<p className="so-homepage-loading" role="status">{t('正在加载首页…', 'Loading homepage…')}</p>}>
              <Homepage />
            </Suspense>
          )}
        </div>
      ))}
    </>
  );
}

export default function HomepageShell() {
  return <LanguageProvider><ShellContent /></LanguageProvider>;
}
