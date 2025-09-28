import { useTheme } from '../contexts/ThemeContext';

// Import translation files
import en from './locales/en.json';
import hi from './locales/hi.json';

// Translation resources
const resources = {
  en,
  hi,
};

// Get nested value from object using dot notation (e.g., "profile.title")
const getNestedValue = (obj, path) => {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : null;
  }, obj);
};

// Translation function
export const useTranslation = () => {
  const { language } = useTheme();

  const t = (key, fallback = key) => {
    const translation = getNestedValue(resources[language], key);
    return translation || fallback;
  };

  return { t, language };
};

// Export translation resources for debugging
export { resources };