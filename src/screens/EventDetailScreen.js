import { Text, StyleSheet, Pressable } from "react-native";
import { useEffect, useState } from "react";
import EventAvailability from "../components/EventAvailability";
import ScreenContainer from "../components/ScreenContainer";
import { getEventAvailability } from "../services/eventService";
import { useSettings } from "../context/SettingsContext";

const EventDetailScreen = ({ route, navigation }) => {
  const { event } = route.params;
  const { colors, t } = useSettings();

  const styles = createStyles(colors);

  const [availability, setAvailability] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [date = "", timeWithSeconds = ""] = (
    event.startTime ?? ""
  ).split("T");

  const time = timeWithSeconds.slice(0, 5);

  const eventDateTime = new Date(event.startTime);
  const isPastEvent = eventDateTime < new Date();

  useEffect(() => {
    const loadAvailability = async () => {
      setErrorMessage("");

      try {
        const data = await getEventAvailability(event.id);
        setAvailability(data);
      } catch (error) {
        console.error("Failed to load availability:", error);
        setErrorMessage("availabilityLoadError");
      } finally {
        setIsLoading(false);
      }
    };

    loadAvailability();
  }, [event.id]);

  const eventWithAvailability = availability
    ? {
        ...event,
        ...availability,
      }
    : event;

  return (
    <ScreenContainer scrollable style={styles.content}>
      <Text style={styles.title}>
        {event.homeTeamName} vs {event.awayTeamName}
      </Text>

      <Text style={styles.venue}>
        {event.venueName}
      </Text>

      <Text style={styles.info}>
        {t("date")}: {date}
      </Text>

      <Text style={styles.info}>
        {t("time")}: {time}
      </Text>

      <Text style={styles.info}>
        {t("ticketPrice")}: €{Number(event.ticketPrice).toFixed(2)}
      </Text>

      {isLoading && (
        <Text style={styles.loadingText}>
          {t("loadingAvailability")}
        </Text>
      )}

      {errorMessage !== "" && (
        <Text style={styles.errorText}>
          {t(errorMessage)}
        </Text>
      )}

      {availability && (
        <EventAvailability event={eventWithAvailability} />
      )}

      {availability && (
        <Pressable
          style={[
            styles.bookButton,
            (availability.soldOut || isPastEvent) &&
              styles.disabledButton,
          ]}
          disabled={availability.soldOut || isPastEvent}
          accessibilityRole="button"
          onPress={() =>
            navigation.navigate("Booking", {
              event: eventWithAvailability,
            })
          }
        >
          <Text style={styles.bookButtonText}>
            {isPastEvent
              ? t("eventEnded")
              : availability.soldOut
                ? t("soldOut")
                : t("bookTickets")}
          </Text>
        </Pressable>
      )}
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

    venue: {
      marginTop: 10,
      fontSize: 16,
      color: colors.secondaryText,
    },

    info: {
      marginTop: 10,
      fontSize: 16,
      color: colors.text,
    },

    loadingText: {
      marginTop: 10,
      fontSize: 16,
      color: colors.secondaryText,
    },

    errorText: {
      marginTop: 10,
      fontSize: 16,
      color: colors.error,
    },

    bookButton: {
      marginTop: 20,
      padding: 15,
      backgroundColor: colors.primary,
      borderRadius: 10,
      alignItems: "center",
    },

    disabledButton: {
      opacity: 0.4,
    },

    bookButtonText: {
      color: colors.buttonText,
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
    },
  });

export default EventDetailScreen;