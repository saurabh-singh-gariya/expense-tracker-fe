import { createSlice } from '@reduxjs/toolkit';

interface ThemeState {
  isDarkMode: boolean;
}

// Helper function to apply theme class to document
const applyThemeClass = (isDark: boolean) => {
  if (typeof window !== 'undefined') {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }
};

// Load theme from localStorage or default to light mode
const getInitialTheme = (): boolean => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('theme');
    if (saved) {
      return saved === 'dark';
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
};

const initialState: ThemeState = {
  isDarkMode: getInitialTheme(),
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode;
      localStorage.setItem('theme', state.isDarkMode ? 'dark' : 'light');
      // Apply theme class to document immediately
      applyThemeClass(state.isDarkMode);
    },
    setTheme: (state, action) => {
      state.isDarkMode = action.payload;
      localStorage.setItem('theme', action.payload ? 'dark' : 'light');
      // Apply theme class to document immediately
      applyThemeClass(action.payload);
    },
  },
});

// Initialize theme on module load (before React renders)
if (typeof window !== 'undefined') {
  const isDark = getInitialTheme();
  applyThemeClass(isDark);
}

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;

