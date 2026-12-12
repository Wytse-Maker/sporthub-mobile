import { View, Text, StyleSheet, Pressable } from "react-native";
import { useSettings } from "../context/SettingsContext";

const EventCard = ({ event, onPress }) => {
  const { colors, t } = useSettings();

  const styles = createStyles(colors);

  const eventDateTime = new Date(event.startTime);
  const isPastEvent = eventDateTime < new Date();

  const [date = "", timeWithSeconds = ""] = (
    event.startTime ?? ""
  ).split("T");

  const time = timeWithSeconds.slice(0, 5);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
    >
      <View style={[styles.card, isPastEvent && styles.pastEventCard]}>
        <Text style={styles.matchup}>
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

        {isPastEvent && (
          <Text style={styles.endedText}>
            {t("eventEnded")}
          </Text>
        )}
      </View>
    </Pressable>
  );
};

const createStyles = (colors) =>
  StyleSheet.create({
    card: {
      padding: 12,
      marginHorizontal: 10,
      marginBottom: 10,
      borderWidth: 1,
      borderRadius: 12,
      backgroundColor: colors.card,
      borderColor: colors.border,
    },

    pastEventCard: {
      opacity: 0.75,
    },

    matchup: {
      fontSize: 15,
      fontWeight: "bold",
      color: colors.text,
    },

    venue: {
      marginTop: 10,
      fontSize: 12,
      color: colors.secondaryText,
    },

    info: {
      marginTop: 5,
      fontSize: 12,
      color: colors.text,
    },

    endedText: {
      marginTop: 10,
      fontSize: 13,
      fontWeight: "bold",
      color: colors.error,
    },
  });

export default EventCard;