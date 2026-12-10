import { useRef, type KeyboardEvent } from 'react';
import { useLanguage } from '../homepages/v1/i18n/LanguageContext';
import { WORKSPACE_URL } from '../shared/links';
import { HOME_VERSIONS, type HomeVersion } from './useHomeVersion';

interface Props {
  version: HomeVersion;
  onSelect: (version: HomeVersion) => void;
}

export default function VersionSwitcherBar({ version, onSelect }: Props) {
  const { t } = useLanguage();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const labels = {
    v1: t('默认首页 (v1)', 'Default home (v1)'),
    v2: t('首页 v2', 'Home v2'),
    v3: t('首页 v3', 'Home v3'),
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % HOME_VERSIONS.length;
    else if (event.key === 'ArrowLeft') next = (index + HOME_VERSIONS.length - 1) % HOME_VERSIONS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = HOME_VERSIONS.length - 1;
    else return;
    event.preventDefault();
    tabs.current[next]?.focus();
    onSelect(HOME_VERSIONS[next]);
  };

  return (
    <nav className="so-switcher" aria-label={t('首页版本切换', 'Homepage versions')}>
      <span className="so-switcher-brand">{t('SocialOps · 首页版本', 'SocialOps · Home')}</span>
      <div className="so-switcher-tabs" role="tablist" aria-label={t('首页版本', 'Home version')}>
        {HOME_VERSIONS.map((item, index) => (
          <button key={item} ref={node => { tabs.current[index] = node; }}
            className="so-switcher-tab" type="button" role="tab" id={`so-tab-${item}`}
            aria-label={labels[item]} aria-selected={version === item} aria-controls={`so-panel-${item}`}
            tabIndex={version === item ? 0 : -1} onClick={() => onSelect(item)}
            onKeyDown={event => handleKeyDown(event, index)}>
            <span className="so-switcher-desktop" aria-hidden="true">{labels[item]}</span>
            <span className="so-switcher-mobile" aria-hidden="true">{item === 'v1' ? t('v1 默认', 'v1 Default') : item}</span>
          </button>
        ))}
      </div>
      <a className="so-switcher-workbench" href={WORKSPACE_URL}>
        <span className="so-switcher-desktop">{t('进入工作台 →', 'Workbench →')}</span>
        <span className="so-switcher-mobile">{t('工作台', 'Workbench')}</span>
      </a>
    </nav>
  );
}
