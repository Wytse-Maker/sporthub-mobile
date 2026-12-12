import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import EventsScreen from "../screens/EventsScreen";
import EventDetailScreen from "../screens/EventDetailScreen";
import BookingScreen from "../screens/BookingScreen";
import BookingConfirmationScreen from "../screens/BookingConfirmationScreen";
import MyBookingsScreen from "../screens/MyBookingsScreen";
import SettingsScreen from "../screens/SettingsScreen";

import { useSettings } from "../context/SettingsContext";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const EventsNavigator = () => {
  const { colors, t } = useSettings();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: "bold",
        },
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="Events"
        component={EventsScreen}
        options={{ title: t("sportHubEvents") }}
      />

      <Stack.Screen
        name="EventDetail"
        component={EventDetailScreen}
        options={({ route }) => ({
          title: `${route.params.event.homeTeamName} vs ${route.params.event.awayTeamName}`,
        })}
      />

      <Stack.Screen
        name="Booking"
        component={BookingScreen}
        options={{ title: t("bookTickets") }}
      />

      <Stack.Screen
        name="BookingConfirmation"
        component={BookingConfirmationScreen}
        options={{ title: t("bookingConfirmed") }}
      />
    </Stack.Navigator>
  );
};

const AppNavigator = () => {
  const { colors, t } = useSettings();

  return (
    <Tab.Navigator
      initialRouteName="EventsTab"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
        },

        headerTintColor: colors.text,

        headerTitleStyle: {
          fontWeight: "bold",
        },

        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },

        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.secondaryText,

        tabBarActiveBackgroundColor: colors.background,

        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: "bold",
        },
      }}
    >
      <Tab.Screen
        name="EventsTab"
        component={EventsNavigator}
        options={{
          title: t("events"),
          headerShown: false,
        }}
      />

      <Tab.Screen
        name="MyBookings"
        component={MyBookingsScreen}
        options={{ title: t("myBookings") }}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: t("settings") }}
      />
    </Tab.Navigator>
  );
};

export default AppNavigator;