import { View, Text, StyleSheet } from "react-native";
import { useSettings } from "../context/SettingsContext";

const EventAvailability = ({ event }) => {
  const { colors, t } = useSettings();

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      <Text style={styles.info}>
        {t("capacity")}: {event.capacity}
      </Text>

      <Text style={styles.info}>
        {t("reservedTickets")}: {event.reservedTickets}
      </Text>

      <Text style={styles.info}>
        {t("availableTickets")}: {event.availableTickets}
      </Text>

      <Text style={styles.info}>
        {t("occupancy")}: {event.occupancyPercentage}%
      </Text>

      <View style={styles.occupancyBar}>
        <View
          style={[
            styles.occupancyFill,
            { width: `${event.occupancyPercentage}%` },
          ]}
        />
      </View>

      <Text
        style={[
          styles.status,
          event.soldOut
            ? styles.soldOutStatus
            : styles.availableStatus,
        ]}
      >
        {event.soldOut
          ? t("soldOut")
          : t("ticketsAvailable")}
      </Text>
    </View>
  );
};

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      marginTop: 15,
    },

    info: {
      marginTop: 10,
      fontSize: 16,
      color: colors.text,
    },

    occupancyBar: {
      height: 20,
      backgroundColor: colors.border,
      borderRadius: 10,
      marginTop: 10,
      overflow: "hidden",
    },

    occupancyFill: {
      height: "100%",
      backgroundColor: colors.primary,
    },

    status: {
      marginTop: 15,
      fontSize: 16,
      fontWeight: "bold",
    },

    soldOutStatus: {
      color: colors.error,
    },

    availableStatus: {
      color: colors.success,
    },
  });

export default EventAvailability;