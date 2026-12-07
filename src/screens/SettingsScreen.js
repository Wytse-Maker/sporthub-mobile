import { View, Text, StyleSheet, Switch } from "react-native";
import { useSettings } from "../context/SettingsContext";

const SettingsScreen = () => {
  const { showPastEvents, setShowPastEvents } = useSettings();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.description}>
        Customize your SportHub experience.
      </Text>

      <View style={styles.settingRow}>
        <View style={styles.settingInfo}>
          <Text style={styles.settingTitle}>Show past events</Text>

          <Text style={styles.settingDescription}>
            Include completed sporting events in the event list.
          </Text>
        </View>

        <Switch
          value={showPastEvents}
          onValueChange={setShowPastEvents}
          accessibilityLabel="Show past events"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    padding: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
  },

  description: {
    marginTop: 15,
    fontSize: 16,
  },

  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 30,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },

  settingInfo: {
    flex: 1,
    marginRight: 15,
  },

  settingTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },

  settingDescription: {
    marginTop: 5,
    fontSize: 14,
    color: "#666",
  },
});

export default SettingsScreen;
