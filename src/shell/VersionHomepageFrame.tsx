import { useEffect, useRef, type SyntheticEvent } from 'react';
import { useLanguage } from '../homepages/v1/i18n/LanguageContext';
import { LOGIN_URL, WORKSPACE_URL } from '../shared/links';

/** The imported DOM apps own their document, theme, routing and event lifecycle. */
export default function VersionHomepageFrame({ version }: { version: 'v2' | 'v3' }) {
  const { setLang, t } = useLanguage();
  const observer = useRef<MutationObserver | null>(null);
  useEffect(() => () => observer.current?.disconnect(), []);

  const onLoad = (event: SyntheticEvent<HTMLIFrameElement>) => {
    observer.current?.disconnect();
    const frame = event.currentTarget;
    const page = frame.contentDocument;
    if (!page || !frame.contentWindow) return;
    page.documentElement.dataset.homeVersion = version;
    const syncSourceState = () => {
      const root = page.documentElement;
      setLang(root.lang.startsWith('en') ? 'en' : 'zh');
      const dark = root.dataset.theme === 'night-edition'
        || frame.contentWindow!.getComputedStyle(root).colorScheme.includes('dark');
      document.documentElement.classList.toggle('dark', dark);
      for (const link of page.querySelectorAll<HTMLAnchorElement>('[data-so-workbench], [data-so-login]')) {
        link.href = link.hasAttribute('data-so-login') ? LOGIN_URL : WORKSPACE_URL;
        link.target = '_top';
      }
    };
    syncSourceState();
    observer.current = new MutationObserver(syncSourceState);
    observer.current.observe(page.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme', 'class'] });
  };

  return (
    <iframe
      className="so-homepage-frame"
      src={`/src/homepages/${version}/index.html`}
      title={t(`SocialOps 首页 ${version}`, `SocialOps homepage ${version}`)}
      onLoad={onLoad}
    />
  );
}
