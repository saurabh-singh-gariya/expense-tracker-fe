import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch, type RootState } from '../store/store';
import { toggleTheme } from '../store/themeSlice';
import { LuMoon, LuSun } from 'react-icons/lu';

const ThemeToggle = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { isDarkMode } = useSelector((state: RootState) => state.theme);

  const handleToggle = () => {
    dispatch(toggleTheme());
    // Force immediate DOM update as backup
    const newTheme = !isDarkMode;
    if (newTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <button
      onClick={handleToggle}
      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      aria-label="Toggle dark mode"
      title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDarkMode ? (
        <LuSun className="text-xl text-yellow-500" />
      ) : (
        <LuMoon className="text-xl text-gray-700 dark:text-gray-300" />
      )}
    </button>
  );
};

export default ThemeToggle;

