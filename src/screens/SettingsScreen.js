import { View, Text, StyleSheet, Switch, Pressable } from "react-native";
import { useSettings } from "../context/SettingsContext";
import ScreenContainer from "../components/ScreenContainer";

const SettingsScreen = () => {
  const {
    showPastEvents,
    setShowPastEvents,
    darkMode,
    setDarkMode,
    colors,
    language,
    setLanguage,
    t,
  } = useSettings();

  const styles = createStyles(colors);

  return (
    <ScreenContainer scrollable style={styles.content}>
      <Text style={styles.title}>
        {t("settings")}
      </Text>

      <Text style={styles.description}>
        {t("settingsDescription")}
      </Text>

      <View style={styles.settingRow}>
        <View style={styles.settingInfo}>
          <Text style={styles.settingTitle}>
            {t("darkMode")}
          </Text>

          <Text style={styles.settingDescription}>
            {t("darkModeDescription")}
          </Text>
        </View>

        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          accessibilityLabel={t("darkMode")}
          trackColor={{
            false: colors.border,
            true: colors.primary,
          }}
        />
      </View>

      <View style={styles.settingRow}>
        <View style={styles.settingInfo}>
          <Text style={styles.settingTitle}>
            {t("showPastEvents")}
          </Text>

          <Text style={styles.settingDescription}>
            {t("showPastEventsDescription")}
          </Text>
        </View>

        <Switch
          value={showPastEvents}
          onValueChange={setShowPastEvents}
          accessibilityLabel={t("showPastEvents")}
          trackColor={{
            false: colors.border,
            true: colors.primary,
          }}
        />
      </View>

      <View style={styles.languageSection}>
        <Text style={styles.settingTitle}>
          {t("language")}
        </Text>

        <Text style={styles.settingDescription}>
          {t("languageDescription")}
        </Text>

        <View style={styles.languageOptions}>
          <Pressable
            style={[
              styles.languageButton,
              language === "en" && styles.selectedLanguageButton,
            ]}
            onPress={() => setLanguage("en")}
            accessibilityRole="button"
            accessibilityState={{
              selected: language === "en",
            }}
          >
            <Text
              style={[
                styles.languageButtonText,
                language === "en" &&
                  styles.selectedLanguageButtonText,
              ]}
            >
              English
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.languageButton,
              language === "nl" && styles.selectedLanguageButton,
            ]}
            onPress={() => setLanguage("nl")}
            accessibilityRole="button"
            accessibilityState={{
              selected: language === "nl",
            }}
          >
            <Text
              style={[
                styles.languageButtonText,
                language === "nl" &&
                  styles.selectedLanguageButtonText,
              ]}
            >
              Nederlands
            </Text>
          </Pressable>
        </View>
      </View>
    </ScreenContainer>
  );
};

const createStyles = (colors) =>
  StyleSheet.create({
    content: {
      padding: 20,
      paddingBottom: 30,
    },

    title: {
      fontSize: 25,
      fontWeight: "bold",
      color: colors.text,
    },

    description: {
      marginTop: 15,
      fontSize: 16,
      color: colors.secondaryText,
    },

    settingRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 30,
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },

    settingInfo: {
      flex: 1,
      marginRight: 15,
    },

    settingTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.text,
    },

    settingDescription: {
      marginTop: 5,
      fontSize: 14,
      color: colors.secondaryText,
    },

    languageSection: {
      marginTop: 30,
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },

    languageOptions: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: 15,
      gap: 10,
    },

    languageButton: {
      flexGrow: 1,
      flexBasis: 120,
      minHeight: 48,
      padding: 12,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      backgroundColor: colors.card,
      alignItems: "center",
      justifyContent: "center",
    },

    selectedLanguageButton: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },

    languageButtonText: {
      fontSize: 14,
      fontWeight: "bold",
      color: colors.text,
      textAlign: "center",
    },

    selectedLanguageButtonText: {
      color: colors.buttonText,
    },
  });

export default SettingsScreen;