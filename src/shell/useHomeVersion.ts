import { useCallback, useEffect, useState } from 'react';

export const HOME_VERSIONS = ['v1', 'v2', 'v3'] as const;
export type HomeVersion = (typeof HOME_VERSIONS)[number];
export const HOME_VERSION_KEY = 'socialops_home_version';

function validVersion(value: string | null): value is HomeVersion {
  return HOME_VERSIONS.some(version => version === value);
}

export function readHomeVersion(): HomeVersion {
  const query = new URLSearchParams(window.location.search);
  if (query.has('home')) {
    const value = query.get('home');
    return validVersion(value) ? value : 'v1';
  }
  try {
    const value = window.localStorage.getItem(HOME_VERSION_KEY);
    return validVersion(value) ? value : 'v1';
  } catch {
    return 'v1';
  }
}

export function useHomeVersion() {
  const [version, setVersion] = useState<HomeVersion>(readHomeVersion);

  useEffect(() => {
    const syncLocation = () => setVersion(readHomeVersion());
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('pageshow', syncLocation);
    return () => {
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('pageshow', syncLocation);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(HOME_VERSION_KEY, version);
    } catch {
      // URL selection remains usable when browser storage is unavailable.
    }
  }, [version]);

  const selectVersion = useCallback((nextVersion: HomeVersion) => {
    window.history.replaceState(null, '', '/?home=' + nextVersion);
    setVersion(nextVersion);
    try {
      window.localStorage.setItem(HOME_VERSION_KEY, nextVersion);
    } catch {
      // Private browsing/storage policies must not prevent switching.
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return { version, selectVersion };
}
