import apiRequest from "./apiClient";
import { DEMO_USER_ID } from "../config/demoConfig";

const createBooking = async (eventId, numberOfTickets) => {
  return apiRequest("/api/bookings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId: DEMO_USER_ID,
      sportEventId: eventId,
      numberOfTickets,
    }),
  });
};

const getBookingsByUserId = async (userId) => {
  return apiRequest(`/api/bookings/users/${userId}`);
};

const cancelBooking = async (bookingId) => {
  return apiRequest(`/api/bookings/${bookingId}/cancel`, {
    method: "PATCH",
  });
};

export { getBookingsByUserId, cancelBooking };
export default createBooking;
