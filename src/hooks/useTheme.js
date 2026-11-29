import { useCallback, useEffect } from 'react';

const STORAGE_KEY = 'color-scheme';

function readStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyMetaScheme(scheme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', scheme ?? 'light dark');
  }
}

export function useTheme() {
  useEffect(() => {
    const syncFromStorage = () => {
      applyMetaScheme(readStoredScheme());
    };

    syncFromStorage();

    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = () => {
      // Never delete an explicit stored override when OS changes.
      if (!readStoredScheme()) {
        applyMetaScheme(null);
      }
    };

    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        syncFromStorage();
      }
    };

    mql.addEventListener('change', handleSystemChange);
    window.addEventListener('storage', handleStorage);

    return () => {
      mql.removeEventListener('change', handleSystemChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const systemScheme = getSystemScheme();
    const storedScheme = readStoredScheme();
    const renderedScheme = storedScheme ?? systemScheme;
    const targetScheme = renderedScheme === 'dark' ? 'light' : 'dark';

    if (targetScheme === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Still apply even when storage is blocked
      }
      applyMetaScheme(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, targetScheme);
      } catch {
        // Still apply even when storage is blocked
      }
      applyMetaScheme(targetScheme);
    }
  }, []);

  return { toggleTheme };
}
