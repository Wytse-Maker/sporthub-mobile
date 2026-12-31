import API_BASE_URL, { IS_CLOUD_API } from "../config/apiConfig";

let demoAccessToken = null;

export class ApiError extends Error {
  constructor(message, status = null, code = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

const request = async (endpoint, options = {}, accessToken = null) => {
  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (IS_CLOUD_API) {
    if (!accessToken) {
      throw new ApiError("Demo access token required", 401, "TOKEN_REQUIRED");
    }

    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  const controller = new AbortController();
  const timeoutMs = IS_CLOUD_API ? 240000 : 30000;

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ApiError(
        `API request failed with status ${response.status}`,
        response.status,
        "HTTP_ERROR",
      );
    }

    return await response.json();
  } catch (error) {
    if (controller.signal.aborted) {
      throw new ApiError("The API request timed out", null, "TIMEOUT");
    }

    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(
      "Unable to communicate with the API",
      null,
      "NETWORK_ERROR",
    );
  } finally {
    clearTimeout(timeoutId);
  }
};

export const authenticateDemoAccess = async (token) => {
  const normalizedToken = token.trim();

  if (!IS_CLOUD_API) {
    throw new ApiError(
      "Cloud API is not configured",
      null,
      "CLOUD_NOT_CONFIGURED",
    );
  }

  if (!/^[a-f0-9]{64}$/.test(normalizedToken)) {
    throw new ApiError(
      "Invalid demo access token format",
      null,
      "INVALID_TOKEN_FORMAT",
    );
  }

  const data = await request("/api/sport-events", {}, normalizedToken);

  if (!Array.isArray(data?.content)) {
    throw new ApiError("Unexpected API response", null, "INVALID_RESPONSE");
  }

  demoAccessToken = normalizedToken;
};

export const clearDemoAccessToken = () => {
  demoAccessToken = null;
};

const apiRequest = (endpoint, options = {}) => {
  return request(endpoint, options, demoAccessToken);
};

export default apiRequest;
