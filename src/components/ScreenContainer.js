import { View, ScrollView, StyleSheet } from "react-native";
import { useSettings } from "../context/SettingsContext";

const ScreenContainer = ({
  children,
  scrollable = false,
  maxWidth = 720,
  style,
}) => {
  const { colors } = useSettings();

  const styles = createStyles(colors, maxWidth);

  if (scrollable) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.content, style]}>
          {children}
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.content, styles.fillContent, style]}>
        {children}
      </View>
    </View>
  );
};

const createStyles = (colors, maxWidth) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    scrollContent: {
      flexGrow: 1,
    },

    content: {
      width: "100%",
      maxWidth: maxWidth,
      alignSelf: "center",
      flexGrow: 1,
    },

    fillContent: {
      flex: 1,
    },
  });

export default ScreenContainer;