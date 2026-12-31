import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSettings } from "../context/SettingsContext";
import { authenticateDemoAccess } from "../services/apiClient";

export default function DemoAccessScreen({ onConnected }) {
  const { colors, t } = useSettings();

  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorKey, setErrorKey] = useState(null);

  const handleConnect = async () => {
    if (loading) {
      return;
    }

    setErrorKey(null);
    setLoading(true);

    try {
      await authenticateDemoAccess(token);

      setToken("");
      onConnected();
    } catch (error) {
      if (error.code === "INVALID_TOKEN_FORMAT") {
        setErrorKey("demoAccessInvalidFormat");
      } else if (error.status === 401) {
        setErrorKey("demoAccessInvalidToken");
      } else if (error.code === "TIMEOUT") {
        setErrorKey("demoAccessTimeout");
      } else {
        setErrorKey("demoAccessConnectionError");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Text
              accessibilityRole="header"
              style={[styles.title, { color: colors.primary }]}
            >
              SportHub
            </Text>

            <Text style={[styles.subtitle, { color: colors.text }]}>
              {t("demoAccessTitle")}
            </Text>

            <Text style={[styles.description, { color: colors.secondaryText }]}>
              {t("demoAccessDescription")}
            </Text>

            <Text style={[styles.label, { color: colors.text }]}>
              {t("demoAccessTokenLabel")}
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  color: colors.text,
                  backgroundColor: colors.inputBackground,
                  borderColor: colors.inputBorder,
                },
              ]}
              value={token}
              onChangeText={(value) => {
                setToken(value);
                setErrorKey(null);
              }}
              placeholder={t("demoAccessPlaceholder")}
              placeholderTextColor={colors.placeholder}
              accessibilityLabel={t("demoAccessTokenLabel")}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="off"
              editable={!loading}
              onSubmitEditing={handleConnect}
            />

            {errorKey && (
              <Text
                accessibilityRole="alert"
                style={[styles.error, { color: colors.error }]}
              >
                {t(errorKey)}
              </Text>
            )}

            <Pressable
              accessibilityRole="button"
              accessibilityState={{
                disabled: loading,
                busy: loading,
              }}
              disabled={loading}
              onPress={handleConnect}
              style={({ pressed }) => [
                styles.button,
                {
                  backgroundColor: loading
                    ? colors.disabledBackground
                    : colors.primary,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              {loading ? (
                <ActivityIndicator color={colors.disabledText} />
              ) : (
                <Text style={[styles.buttonText, { color: colors.buttonText }]}>
                  {t("demoAccessConnect")}
                </Text>
              )}
            </Pressable>

            <Text
              accessibilityLiveRegion="polite"
              style={[styles.hint, { color: colors.secondaryText }]}
            >
              {loading ? t("demoAccessConnecting") : t("demoAccessColdStart")}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 480,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    minHeight: 48,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  error: {
    fontSize: 14,
    marginBottom: 16,
  },
  hint: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 16,
  },
});
