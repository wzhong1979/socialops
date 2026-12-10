import { useLanguage } from '../homepages/v1/i18n/LanguageContext';

export default function UnavailableHomepage({ version }: { version: 'v2' | 'v3' }) {
  const { t } = useLanguage();
  return (
    <main className="so-homepage-placeholder">
      <div className="so-homepage-placeholder-card">
        <p className="so-homepage-placeholder-label">SocialOps · {version}</p>
        <h1>{t(`首页 ${version} 尚未接入`, `Homepage ${version} is not connected yet`)}</h1>
        <p>{t('该版本仍在准备中。你可以从顶部切回默认首页，或进入现有工作台。', 'This version is still being prepared. Choose the default homepage above or enter the existing workbench.')}</p>
      </div>
    </main>
  );
}
