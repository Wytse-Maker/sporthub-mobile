export const CLOUD_API_BASE_URL = "https://sporthub-booking-api.onrender.com";

const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_BASE_URL?.trim() || "http://localhost:8080"
).replace(/\/+$/, "");

export const IS_CLOUD_API = API_BASE_URL === CLOUD_API_BASE_URL;

export default API_BASE_URL;
