import { useEffect, useState } from 'react';

const loaders = {
  pt: () => import('../locales/pt.js'),
  en: () => import('../locales/en.js'),
};

const storageKey = 'portfolio-language';

function getInitialLanguage() {
  try {
    return localStorage.getItem(storageKey) === 'en'
      ? 'en'
      : 'pt';
  } catch {
    return 'pt';
  }
}

export default function useLanguage() {
  const [requested, setRequested] = useState(getInitialLanguage);
  const [current, setCurrent] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const { default: t } = await loaders[requested]();

        if (cancelled) return;

        setCurrent({ language: requested, t });
      } catch {
        if (!cancelled) setFailed(true);
        return;
      }

      try {
        localStorage.setItem(storageKey, requested);
      } catch {
        // The selected language still works without browser storage.
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [requested]);

  function toggleLanguage() {
    setFailed(false);
    setRequested(current.language === 'pt' ? 'en' : 'pt');
  }

  return {
    language: current?.language ?? requested,
    t: current?.t,
    loading: !failed && current?.language !== requested,
    failed,
    toggleLanguage,
  };
}