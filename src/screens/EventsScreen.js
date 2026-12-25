import {
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
} from "react-native";

import { useState, useEffect } from "react";
import EventCard from "../components/EventCard";
import ScreenContainer from "../components/ScreenContainer";
import getEvents from "../services/eventService";
import { useSettings } from "../context/SettingsContext";

const EventsScreen = ({ navigation }) => {
  const { showPastEvents, colors, t } = useSettings();

  const styles = createStyles(colors);

  const [searchText, setSearchText] = useState("");
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadEvents = async () => {
      try {
        const data = await getEvents();

        if (!Array.isArray(data)) {
          throw new Error("Invalid events response");
        }

        if (!ignore) {
          setEvents(data);
        }
      } catch (error) {
        console.error("Failed to load events:", error);

        if (!ignore) {
          setErrorMessage("eventsLoadError");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadEvents();

    return () => {
      ignore = true;
    };
  }, [retryCount]);

  const handleRetry = () => {
    setIsLoading(true);
    setErrorMessage("");
    setRetryCount((count) => count + 1);
  };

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
      <ScreenContainer style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />

        <Text style={styles.loadingText} accessibilityLiveRegion="polite">
          {t("loadingEvents")}
        </Text>
      </ScreenContainer>
    );
  }

  if (errorMessage !== "") {
    return (
      <ScreenContainer>
        <Text
          style={styles.errorText}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          {t(errorMessage)}
        </Text>

        <Pressable
          style={styles.retryButton}
          accessibilityRole="button"
          onPress={handleRetry}
        >
          <Text style={styles.retryButtonText}>{t("retry")}</Text>
        </Pressable>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <Text style={styles.title} accessibilityRole="header">
        {t("sportHubEvents")}
      </Text>

      <TextInput
        value={searchText}
        onChangeText={setSearchText}
        style={styles.searchbar}
        placeholder={t("searchEvents")}
        placeholderTextColor={colors.placeholder}
        accessibilityLabel={t("searchAccessibility")}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
      />

      <FlatList
        style={styles.list}
        data={filteredEvents}
        keyExtractor={(item) => item.id.toString()}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={
          filteredEvents.length === 0 ? styles.emptyList : styles.listContent
        }
        ListEmptyComponent={
          <Text style={styles.emptyText} accessibilityLiveRegion="polite">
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
    </ScreenContainer>
  );
};

const createStyles = (colors) =>
  StyleSheet.create({
    title: {
      fontSize: 25,
      fontWeight: "bold",
      marginTop: 10,
      marginHorizontal: 10,
      color: colors.text,
    },

    searchbar: {
      padding: 12,
      minHeight: 48,
      borderWidth: 1,
      borderColor: colors.inputBorder,
      borderRadius: 8,
      margin: 10,
      fontSize: 16,
      backgroundColor: colors.inputBackground,
      color: colors.text,
    },

    list: {
      flex: 1,
    },

    listContent: {
      paddingBottom: 15,
    },

    loadingContainer: {
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },

    loadingText: {
      marginTop: 15,
      fontSize: 16,
      color: colors.secondaryText,
      textAlign: "center",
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
