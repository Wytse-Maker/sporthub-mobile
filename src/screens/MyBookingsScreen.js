import { View, Text, StyleSheet, FlatList, Pressable } from "react-native";

import { useCallback, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getBookingsByUserId, cancelBooking } from "../services/bookingService";
import { getEventById } from "../services/eventService";
import { useSettings } from "../context/SettingsContext";
import ScreenContainer from "../components/ScreenContainer";

const MyBookingsScreen = () => {
  const { colors, t } = useSettings();

  const styles = createStyles(colors);

  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadErrorMessage, setLoadErrorMessage] = useState("");
  const [actionErrorMessage, setActionErrorMessage] = useState("");
  const [cancellingBookingId, setCancellingBookingId] = useState(null);

  const loadBookings = useCallback(async () => {
    setIsLoading(true);
    setLoadErrorMessage("");

    try {
      const data = await getBookingsByUserId(1);

      const bookingsWithEvents = await Promise.all(
        data.map(async (booking) => {
          const event = await getEventById(booking.sportEventId);

          return {
            ...booking,
            event,
          };
        }),
      );

      setBookings(bookingsWithEvents);
    } catch (error) {
      console.error("Failed to load bookings:", error);
      setLoadErrorMessage("bookingsLoadError");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadBookings();
    }, [loadBookings]),
  );

  const handleCancelBooking = async (bookingId) => {
    if (cancellingBookingId !== null) {
      return;
    }

    setCancellingBookingId(bookingId);
    setActionErrorMessage("");

    try {
      const updatedBooking = await cancelBooking(bookingId);

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking.id === bookingId
            ? {
                ...booking,
                ...updatedBooking,
              }
            : booking,
        ),
      );
    } catch (error) {
      console.error("Failed to cancel booking:", error);
      setActionErrorMessage("cancelBookingError");
    } finally {
      setCancellingBookingId(null);
    }
  };

  if (isLoading) {
    return (
      <ScreenContainer style={styles.content}>
        <Text
          style={styles.loadingText}
          accessibilityLiveRegion="polite"
        >
          {t("loadingBookings")}
        </Text>
      </ScreenContainer>
    );
  }

  if (loadErrorMessage !== "") {
    return (
      <ScreenContainer style={styles.content}>
        <Text
          style={styles.errorText}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          {t(loadErrorMessage)}
        </Text>

        <Pressable
          style={styles.retryButton}
          accessibilityRole="button"
          onPress={loadBookings}
        >
          <Text style={styles.retryButtonText}>
            {t("retry")}
          </Text>
        </Pressable>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer style={styles.content}>
      <Text
        style={styles.title}
        accessibilityRole="header"
      >
        {t("myBookings")}
      </Text>

      {actionErrorMessage !== "" && (
        <Text
          style={styles.errorText}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          {t(actionErrorMessage)}
        </Text>
      )}

      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={bookings}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text
            style={styles.emptyText}
            accessibilityLiveRegion="polite"
          >
            {t("noBookings")}
          </Text>
        }
        renderItem={({ item }) => {
          const [date = "", timeWithSeconds = ""] = (
            item.event?.startTime ?? ""
          ).split("T");

          const time = timeWithSeconds.slice(0, 5);

          const ticketPrice = Number(item.event?.ticketPrice ?? 0);
          const totalPrice = ticketPrice * item.numberOfTickets;

          const isCancelled = item.status === "CANCELLED";
          const isCancelling = cancellingBookingId === item.id;
          const isCancelDisabled = cancellingBookingId !== null;

          const bookingStatus =
            item.status === "ACTIVE"
              ? t("active")
              : item.status === "CANCELLED"
                ? t("cancelled")
                : item.status;

          return (
            <View
              style={[
                styles.card,
                isCancelled && styles.cancelledCard,
              ]}
            >
              <Text
                style={styles.matchup}
                accessibilityRole="header"
              >
                {item.event?.homeTeamName} vs {item.event?.awayTeamName}
              </Text>

              <Text style={styles.info}>
                {t("venue")}: {item.event?.venueName}
              </Text>

              <Text style={styles.info}>
                {t("date")}: {date}
              </Text>

              <Text style={styles.info}>
                {t("time")}: {time}
              </Text>

              <Text style={styles.info}>
                {t("pricePerTicket")}: €{ticketPrice.toFixed(2)}
              </Text>

              <Text style={styles.info}>
                {t("tickets")}: {item.numberOfTickets}
              </Text>

              <Text style={styles.totalPrice}>
                {t("totalPrice")}: €{totalPrice.toFixed(2)}
              </Text>

              <Text
                accessibilityLiveRegion="polite"
                style={[
                  styles.status,
                  isCancelled
                    ? styles.cancelledStatus
                    : item.status === "ACTIVE"
                      ? styles.activeStatus
                      : null,
                ]}
              >
                {t("status")}: {bookingStatus}
              </Text>

              {item.status === "ACTIVE" && (
                <Pressable
                  style={[
                    styles.cancelButton,
                    isCancelDisabled && styles.disabledButton,
                  ]}
                  disabled={isCancelDisabled}
                  accessibilityRole="button"
                  accessibilityLabel={
                    `${isCancelling
                      ? t("cancelling")
                      : t("cancelBooking")}: ` +
                    `${item.event?.homeTeamName} vs ` +
                    `${item.event?.awayTeamName}`
                  }
                  accessibilityState={{
                    disabled: isCancelDisabled,
                    busy: isCancelling,
                  }}
                  onPress={() => handleCancelBooking(item.id)}
                >
                  <Text
                    style={[
                      styles.cancelButtonText,
                      isCancelDisabled &&
                        styles.disabledButtonText,
                    ]}
                  >
                    {isCancelling
                      ? t("cancelling")
                      : t("cancelBooking")}
                  </Text>
                </Pressable>
              )}
            </View>
          );
        }}
      />
    </ScreenContainer>
  );
};

const createStyles = (colors) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: 20,
      paddingTop: 20,
    },

    title: {
      fontSize: 25,
      fontWeight: "bold",
      marginBottom: 20,
      color: colors.text,
    },

    list: {
      flex: 1,
    },

    listContent: {
      paddingBottom: 20,
    },

    loadingText: {
      fontSize: 16,
      color: colors.secondaryText,
    },

    card: {
      padding: 15,
      marginBottom: 12,
      borderWidth: 1,
      borderRadius: 10,
      backgroundColor: colors.card,
      borderColor: colors.border,
    },

    cancelledCard: {
      borderStyle: "dashed",
    },

    matchup: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 10,
      color: colors.text,
    },

    info: {
      marginBottom: 5,
      fontSize: 16,
      color: colors.text,
    },

    totalPrice: {
      marginTop: 5,
      marginBottom: 8,
      fontSize: 17,
      fontWeight: "bold",
      color: colors.text,
    },

    status: {
      marginTop: 5,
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

    cancelButton: {
      marginTop: 15,
      padding: 10,
      minHeight: 48,
      backgroundColor: colors.primary,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },

    cancelButtonText: {
      color: colors.buttonText,
      fontWeight: "bold",
      textAlign: "center",
    },

    retryButton: {
      marginTop: 20,
      padding: 12,
      minHeight: 48,
      backgroundColor: colors.primary,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },

    retryButtonText: {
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
      fontSize: 16,
      fontWeight: "bold",
      marginBottom: 10,
      color: colors.error,
    },

    emptyText: {
      fontSize: 16,
      marginTop: 20,
      color: colors.secondaryText,
    },
  });

export default MyBookingsScreen;