import { useEffect, useState } from 'react';

const readDark = (): boolean => document.documentElement.classList.contains('dark');

export const useIsDark = (): boolean => {
  const [isDark, setIsDark] = useState<boolean>(readDark);

  useEffect(() => {
    const observer = new MutationObserver(() => setIsDark(readDark()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return isDark;
};

export default useIsDark;
