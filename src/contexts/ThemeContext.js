import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import theme from '../config/theme';

const ThemeContext = createContext();

// Theme reducer
const themeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    
    case 'SET_THEME_MODE':
      return { ...state, themeMode: action.payload };
    
    case 'TOGGLE_LANGUAGE':
      return { 
        ...state, 
        language: state.language === 'en' ? 'hi' : 'en' 
      };
    
    case 'LOAD_PREFERENCES':
      return { ...state, ...action.payload };
    
    default:
      return state;
  }
};

// Initial state
const initialState = {
  language: 'en',
  themeMode: 'light', // light or dark
  theme,
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  // Load saved preferences on app start
  useEffect(() => {
    loadThemePreferences();
  }, []);

  // Save preferences when they change
  useEffect(() => {
    saveThemePreferences();
  }, [state.language, state.themeMode]);

  const loadThemePreferences = async () => {
    try {
      const preferences = await AsyncStorage.getItem('themePreferences');
      if (preferences) {
        const parsed = JSON.parse(preferences);
        dispatch({ type: 'LOAD_PREFERENCES', payload: parsed });
      }
    } catch (error) {
      console.error('Error loading theme preferences:', error);
    }
  };

  const saveThemePreferences = async () => {
    try {
      const preferences = {
        language: state.language,
        themeMode: state.themeMode
      };
      await AsyncStorage.setItem('themePreferences', JSON.stringify(preferences));
    } catch (error) {
      console.error('Error saving theme preferences:', error);
    }
  };

  const setLanguage = (language) => {
    dispatch({ type: 'SET_LANGUAGE', payload: language });
  };

  const toggleLanguage = () => {
    dispatch({ type: 'TOGGLE_LANGUAGE' });
  };

  const setThemeMode = (mode) => {
    dispatch({ type: 'SET_THEME_MODE', payload: mode });
  };

  const value = {
    ...state,
    setLanguage,
    toggleLanguage,
    setThemeMode,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook to use theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};