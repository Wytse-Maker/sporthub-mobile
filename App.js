import { useState } from "react";
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import AppNavigator from "./src/navigation/AppNavigator";
import DemoAccessScreen from "./src/screens/DemoAccessScreen";
import { IS_CLOUD_API } from "./src/config/apiConfig";
import { SettingsProvider, useSettings } from "./src/context/SettingsContext";

const AppContent = () => {
  const { darkMode, colors } = useSettings();
  const [hasDemoAccess, setHasDemoAccess] = useState(false);

  const baseTheme = darkMode ? DarkTheme : DefaultTheme;

  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      notification: colors.error,
    },
  };

  if (IS_CLOUD_API && !hasDemoAccess) {
    return <DemoAccessScreen onConnected={() => setHasDemoAccess(true)} />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <AppNavigator />
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <AppContent />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
