import { createContext, useContext, useState } from "react";
import { lightColors, darkColors } from "../theme/colors";
import { translations } from "../i18n/translations";

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const [showPastEvents, setShowPastEvents] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");

  const colors = darkMode ? darkColors : lightColors;

  const t = (key, params = {}) => {
    let translation =
      translations[language]?.[key] ??
      translations.en[key] ??
      key;

    Object.entries(params).forEach(([name, value]) => {
      translation = translation.replaceAll(
        `{${name}}`,
        String(value),
      );
    });

    return translation;
  };

  return (
    <SettingsContext.Provider
      value={{
        showPastEvents,
        setShowPastEvents,
        darkMode,
        setDarkMode,
        colors,
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  return useContext(SettingsContext);
};