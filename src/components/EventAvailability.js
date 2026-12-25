import { View, Text, StyleSheet } from "react-native";
import { useSettings } from "../context/SettingsContext";

const EventAvailability = ({ event }) => {
  const { colors, t } = useSettings();

  const styles = createStyles(colors);

  const {
    capacity,
    reservedTickets,
    availableTickets,
    occupancyPercentage: rawOccupancy,
    soldOut,
  } = event;

  const occupancyPercentage =
    typeof rawOccupancy === "number" ||
    (typeof rawOccupancy === "string" && rawOccupancy.trim() !== "")
      ? Number(rawOccupancy)
      : NaN;

  const hasValidOccupancy =
    Number.isFinite(occupancyPercentage) &&
    occupancyPercentage >= 0 &&
    occupancyPercentage <= 100;

  return (
    <View style={styles.container}>
      <Text style={styles.info}>
        {t("capacity")}: {capacity}
      </Text>

      <Text style={styles.info}>
        {t("reservedTickets")}: {reservedTickets}
      </Text>

      <Text style={styles.info}>
        {t("availableTickets")}: {availableTickets}
      </Text>

      <Text style={styles.info}>
        {t("occupancy")}: {hasValidOccupancy ? `${occupancyPercentage}%` : "—"}
      </Text>

      {hasValidOccupancy && (
        <View
          style={styles.occupancyBar}
          accessible={true}
          accessibilityRole="progressbar"
          accessibilityLabel={t("occupancy")}
          accessibilityValue={{
            min: 0,
            max: 100,
            now: Math.round(occupancyPercentage),
          }}
        >
          <View
            style={[styles.occupancyFill, { width: `${occupancyPercentage}%` }]}
          />
        </View>
      )}

      <Text
        accessibilityLiveRegion="polite"
        style={[
          styles.status,
          soldOut ? styles.soldOutStatus : styles.availableStatus,
        ]}
      >
        {soldOut ? t("soldOut") : t("ticketsAvailable")}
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
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.inputBorder,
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
