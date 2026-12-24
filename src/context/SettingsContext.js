import { createContext, useContext, useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { lightColors, darkColors } from "../theme/colors";
import { translations } from "../i18n/translations";

const SettingsContext = createContext(null);

const STORAGE_KEY = "@sporthub/settings";

export const SettingsProvider = ({ children }) => {
  const [showPastEvents, setShowPastEvents] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");
  const [storageStatus, setStorageStatus] = useState("loading");

  const colors = darkMode ? darkColors : lightColors;

  useEffect(() => {
    let isMounted = true;

    const loadSettings = async () => {
      try {
        const storedSettings = await AsyncStorage.getItem(STORAGE_KEY);

        if (!isMounted) {
          return;
        }

        if (storedSettings !== null) {
          const settings = JSON.parse(storedSettings);

          if (typeof settings?.showPastEvents === "boolean") {
            setShowPastEvents(settings.showPastEvents);
          }

          if (typeof settings?.darkMode === "boolean") {
            setDarkMode(settings.darkMode);
          }

          if (
            settings?.language === "en" ||
            settings?.language === "nl"
          ) {
            setLanguage(settings.language);
          }
        }

        setStorageStatus("ready");
      } catch (error) {
        console.error("Failed to load settings:", error);

        if (isMounted) {
          setStorageStatus("unavailable");
        }
      }
    };

    loadSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (storageStatus !== "ready") {
      return;
    }

    const saveSettings = async () => {
      try {
        const settings = {
          showPastEvents,
          darkMode,
          language,
        };

        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(settings),
        );
      } catch (error) {
        console.error("Failed to save settings:", error);
      }
    };

    saveSettings();
  }, [showPastEvents, darkMode, language, storageStatus]);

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

  if (storageStatus === "loading") {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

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