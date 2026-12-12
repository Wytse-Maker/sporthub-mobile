import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Pressable,
} from "react-native";

import { useState, useEffect } from "react";
import EventCard from "../components/EventCard";
import getEvents from "../services/eventService";
import { useSettings } from "../context/SettingsContext";

const EventsScreen = ({ navigation }) => {
  const { showPastEvents, colors, t } = useSettings();

  const styles = createStyles(colors);

  const [searchText, setSearchText] = useState("");
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadEvents = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const data = await getEvents();
      setEvents(data);
    } catch (error) {
      console.error("Failed to load events:", error);
      setErrorMessage("eventsLoadError");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const now = new Date();
  const searchValue = searchText.trim().toLowerCase();

  const filteredEvents = events
    .filter((item) => {
      const eventDate = new Date(item.startTime);
      const isPastEvent = eventDate < now;

      if (!showPastEvents && isPastEvent) {
        return false;
      }

      return (
        item.homeTeamName.toLowerCase().includes(searchValue) ||
        item.awayTeamName.toLowerCase().includes(searchValue) ||
        item.venueName.toLowerCase().includes(searchValue)
      );
    })
    .sort((eventA, eventB) => {
      const dateA = new Date(eventA.startTime);
      const dateB = new Date(eventB.startTime);

      const eventAIsPast = dateA < now;
      const eventBIsPast = dateB < now;

      if (eventAIsPast && !eventBIsPast) {
        return 1;
      }

      if (!eventAIsPast && eventBIsPast) {
        return -1;
      }

      if (!eventAIsPast && !eventBIsPast) {
        return dateA - dateB;
      }

      return dateB - dateA;
    });

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>
          {t("loadingEvents")}
        </Text>
      </View>
    );
  }

  if (errorMessage !== "") {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          {t(errorMessage)}
        </Text>

        <Pressable
          style={styles.retryButton}
          accessibilityRole="button"
          onPress={loadEvents}
        >
          <Text style={styles.retryButtonText}>
            {t("retry")}
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {t("sportHubEvents")}
      </Text>

      <TextInput
        value={searchText}
        onChangeText={setSearchText}
        style={styles.searchbar}
        placeholder={t("searchEvents")}
        placeholderTextColor={colors.placeholder}
        accessibilityLabel={t("searchAccessibility")}
      />

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={
          filteredEvents.length === 0 ? styles.emptyList : undefined
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {t("noEventsFound")}
          </Text>
        }
        renderItem={({ item }) => (
          <EventCard
            event={item}
            onPress={() =>
              navigation.navigate("EventDetail", {
                event: item,
              })
            }
          />
        )}
      />
    </View>
  );
};

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },

    title: {
      fontSize: 25,
      fontWeight: "bold",
      marginTop: 10,
      marginHorizontal: 10,
      color: colors.text,
    },

    searchbar: {
      padding: 10,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      margin: 10,
      backgroundColor: colors.inputBackground,
      color: colors.text,
    },

    loadingText: {
      margin: 20,
      fontSize: 16,
      color: colors.secondaryText,
    },

    errorText: {
      margin: 20,
      fontSize: 16,
      fontWeight: "bold",
      color: colors.error,
    },

    retryButton: {
      marginHorizontal: 20,
      padding: 12,
      backgroundColor: colors.primary,
      borderRadius: 8,
      alignItems: "center",
    },

    retryButtonText: {
      color: colors.buttonText,
      fontSize: 16,
      fontWeight: "bold",
    },

    emptyList: {
      flexGrow: 1,
    },

    emptyText: {
      margin: 20,
      fontSize: 16,
      color: colors.secondaryText,
    },
  });

export default EventsScreen;