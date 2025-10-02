import { signal, effect } from '@preact/signals-react';

const getInitialTheme = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('theme') || 'light';
  }
  return 'light';
};
export const themeSignal = signal(getInitialTheme());
effect(() => {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', themeSignal.value === 'dark');
    localStorage.setItem('theme', themeSignal.value);
  }
});
export const langSignal = signal('hi');
export const textSignal = signal('');
