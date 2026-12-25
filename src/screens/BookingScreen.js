import { View, Text, StyleSheet, Pressable } from "react-native";
import { useState } from "react";
import createBooking from "../services/bookingService";
import { useSettings } from "../context/SettingsContext";
import ScreenContainer from "../components/ScreenContainer";

const MAX_TICKETS_PER_BOOKING = 4;

const BookingScreen = ({ route, navigation }) => {
  const { event } = route.params;
  const { colors, t } = useSettings();

  const styles = createStyles(colors);

  const availableTickets = Number(event.availableTickets);

  const maxTickets =
    Number.isSafeInteger(availableTickets) && availableTickets > 0
      ? Math.min(MAX_TICKETS_PER_BOOKING, availableTickets)
      : 0;

  const [ticketCount, setTicketCount] = useState(maxTickets > 0 ? 1 : 0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const totalPrice = event.ticketPrice * ticketCount;

  const isDecreaseDisabled = ticketCount <= 1 || isSubmitting;
  const isIncreaseDisabled = ticketCount >= maxTickets || isSubmitting;

  const isConfirmDisabled =
    isSubmitting ||
    !Number.isInteger(ticketCount) ||
    ticketCount < 1 ||
    ticketCount > maxTickets;

  const handleConfirmBooking = async () => {
    if (isConfirmDisabled) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const booking = await createBooking(event.id, ticketCount);

      navigation.navigate("BookingConfirmation", {
        event,
        numberOfTickets: ticketCount,
        booking,
      });
    } catch (error) {
      console.error("Booking failed:", error);
      setErrorMessage("bookingError");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScreenContainer scrollable style={styles.content}>
      <Text style={styles.title} accessibilityRole="header">
        {t("bookTickets")}
      </Text>

      <Text style={styles.matchup}>
        {event.homeTeamName} vs {event.awayTeamName}
      </Text>

      <Text style={styles.priceText}>
        {t("pricePerTicket")}: €{Number(event.ticketPrice).toFixed(2)}
      </Text>

      <View style={styles.counter}>
        <Pressable
          style={[
            styles.counterButton,
            isDecreaseDisabled && styles.disabledButton,
          ]}
          disabled={isDecreaseDisabled}
          accessibilityLabel={t("decreaseTickets")}
          accessibilityRole="button"
          accessibilityState={{
            disabled: isDecreaseDisabled,
          }}
          onPress={() =>
            setTicketCount((currentCount) =>
              currentCount > 1 ? currentCount - 1 : currentCount,
            )
          }
        >
          <Text
            style={[
              styles.counterButtonText,
              isDecreaseDisabled && styles.disabledButtonText,
            ]}
          >
            -
          </Text>
        </Pressable>

        <Text
          style={styles.ticketCount}
          accessibilityLabel={`${t("tickets")}: ${ticketCount}`}
          accessibilityLiveRegion="polite"
        >
          {ticketCount}
        </Text>

        <Pressable
          style={[
            styles.counterButton,
            isIncreaseDisabled && styles.disabledButton,
          ]}
          disabled={isIncreaseDisabled}
          accessibilityLabel={t("increaseTickets")}
          accessibilityRole="button"
          accessibilityState={{
            disabled: isIncreaseDisabled,
          }}
          onPress={() =>
            setTicketCount((currentCount) =>
              currentCount < maxTickets ? currentCount + 1 : currentCount,
            )
          }
        >
          <Text
            style={[
              styles.counterButtonText,
              isIncreaseDisabled && styles.disabledButtonText,
            ]}
          >
            +
          </Text>
        </Pressable>
      </View>

      <Text style={styles.availabilityText}>
        {t("maximumTickets", { count: maxTickets })}
      </Text>

      <Text style={styles.totalPriceText}>
        {t("totalPrice")}: €{totalPrice.toFixed(2)}
      </Text>

      {errorMessage !== "" && (
        <Text
          style={styles.errorText}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          {t(errorMessage)}
        </Text>
      )}

      <Pressable
        style={[
          styles.confirmButton,
          isConfirmDisabled && styles.disabledButton,
        ]}
        disabled={isConfirmDisabled}
        accessibilityRole="button"
        accessibilityState={{
          disabled: isConfirmDisabled,
          busy: isSubmitting,
        }}
        onPress={handleConfirmBooking}
      >
        <Text
          style={[
            styles.confirmButtonText,
            isConfirmDisabled && styles.disabledButtonText,
          ]}
        >
          {isSubmitting ? t("bookingInProgress") : t("confirmBooking")}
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

    matchup: {
      marginTop: 15,
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
    },

    priceText: {
      marginTop: 15,
      fontSize: 16,
      color: colors.text,
    },

    counter: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      flexWrap: "wrap",
      gap: 20,
      marginTop: 25,
    },

    counterButton: {
      minWidth: 48,
      minHeight: 48,
      padding: 8,
      backgroundColor: colors.primary,
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
    },

    counterButtonText: {
      color: colors.buttonText,
      fontSize: 24,
      fontWeight: "bold",
    },

    ticketCount: {
      minWidth: 30,
      textAlign: "center",
      fontSize: 22,
      fontWeight: "bold",
      color: colors.text,
    },

    availabilityText: {
      marginTop: 10,
      fontSize: 14,
      color: colors.secondaryText,
      textAlign: "center",
    },

    totalPriceText: {
      marginTop: 20,
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
    },

    confirmButton: {
      marginTop: 30,
      padding: 15,
      minHeight: 48,
      backgroundColor: colors.primary,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },

    confirmButtonText: {
      color: colors.buttonText,
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
    },

    disabledButton: {
      backgroundColor: colors.disabledBackground,
    },

    disabledButtonText: {
      color: colors.disabledText,
    },

    errorText: {
      marginTop: 20,
      fontSize: 14,
      fontWeight: "bold",
      color: colors.error,
    },
  });

export default BookingScreen;
