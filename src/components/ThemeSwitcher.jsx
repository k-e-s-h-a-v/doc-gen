import { useState } from 'react';
import { FaRegSun, FaRegMoon } from 'react-icons/fa';
import { themeSignal } from '../signals';

function ThemeSwitcher() {
  const [animating, setAnimating] = useState(false);
  const isDark = themeSignal.value === 'dark';

  const SunIcon = () => (
    <span className="flex items-center justify-center text-yellow-400">
      <FaRegSun size={28} style={{ stroke: '#333', strokeWidth: 2 }} />
    </span>
  );
  const MoonIcon = () => (
    <span className="flex items-center justify-center text-blue-400">
      <FaRegMoon size={28} />
    </span>
  );

  const handleToggle = () => {
    setAnimating(true);
    setTimeout(() => {
      themeSignal.value = isDark ? 'light' : 'dark';
      setAnimating(false);
    }, 300);
  };

  return (
    <div className="mb-4 flex items-center justify-center">
      <button
        type="button"
        aria-label="Toggle theme"
        onClick={handleToggle}
        className={
          `relative w-20 h-10 rounded-full bg-light-accent1 dark:bg-dark-accent1 transition-colors duration-300 flex items-center px-2 focus:outline-none`
        }
        style={{ minWidth: '80px' }}
      >
        <span
          className={
            `absolute top-1 left-1 transition-all duration-300`
            + (isDark ? ' translate-x-10' : ' translate-x-0')
            + (animating ? ' scale-110' : '')
          }
          style={{ zIndex: 2 }}
        >
          {isDark ? <MoonIcon /> : <SunIcon />}
        </span>
      </button>
    </div>
  );
}

export default ThemeSwitcher;
