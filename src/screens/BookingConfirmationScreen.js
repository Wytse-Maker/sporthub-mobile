import { Text, StyleSheet, Pressable } from "react-native";
import { useSettings } from "../context/SettingsContext";
import ScreenContainer from "../components/ScreenContainer";

const BookingConfirmationScreen = ({ route, navigation }) => {
  const { event, numberOfTickets, booking } = route.params;
  const { colors, t } = useSettings();

  const styles = createStyles(colors);

  const totalPrice = event.ticketPrice * numberOfTickets;

  const bookingStatus =
    booking.status === "ACTIVE"
      ? t("active")
      : booking.status === "CANCELLED"
        ? t("cancelled")
        : booking.status;

  return (
    <ScreenContainer scrollable style={styles.content}>
      <Text style={styles.title}>
        {t("bookingConfirmed")}
      </Text>

      <Text style={styles.message}>
        {t("bookingSuccess")}
      </Text>

      <Text style={styles.info}>
        {event.homeTeamName} vs {event.awayTeamName}
      </Text>

      <Text style={styles.info}>
        {t("venue")}: {event.venueName}
      </Text>

      <Text style={styles.info}>
        {t("pricePerTicket")}: €{Number(event.ticketPrice).toFixed(2)}
      </Text>

      <Text style={styles.info}>
        {t("tickets")}: {numberOfTickets}
      </Text>

      <Text style={styles.totalPrice}>
        {t("totalPrice")}: €{totalPrice.toFixed(2)}
      </Text>

      <Text
        style={[
          styles.status,
          booking.status === "ACTIVE"
            ? styles.activeStatus
            : booking.status === "CANCELLED"
              ? styles.cancelledStatus
              : null,
        ]}
      >
        {t("status")}: {bookingStatus}
      </Text>

      <Pressable
        style={styles.backButton}
        accessibilityRole="button"
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.backButtonText}>
          {t("backToEvents")}
        </Text>
      </Pressable>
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

    message: {
      marginTop: 15,
      fontSize: 16,
      color: colors.success,
    },

    info: {
      marginTop: 10,
      fontSize: 16,
      color: colors.text,
    },

    totalPrice: {
      marginTop: 15,
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
    },

    status: {
      marginTop: 15,
      fontSize: 16,
      fontWeight: "bold",
      color: colors.text,
    },

    activeStatus: {
      color: colors.success,
    },

    cancelledStatus: {
      color: colors.error,
    },

    backButton: {
      marginTop: 30,
      padding: 15,
      minHeight: 48,
      backgroundColor: colors.primary,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },

    backButtonText: {
      color: colors.buttonText,
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
    },
  });

export default BookingConfirmationScreen;