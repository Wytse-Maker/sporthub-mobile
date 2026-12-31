# SportHub Mobile

SportHub Mobile is a cross-platform sports event booking application built with React Native and Expo. It connects to a custom Java Spring Boot REST API for browsing NBA events, checking ticket availability and managing bookings.

The application was developed as an educational and software development portfolio project.

## Features

- Browse NBA sporting events.
- Search and filter sporting events.
- View event details and ticket prices.
- Check ticket availability and event occupancy.
- Reserve up to four tickets per booking.
- View and cancel existing bookings.
- Display or hide completed sporting events.
- Switch between light and dark mode.
- Switch between English and Dutch.
- Persist user preferences locally.
- Connect to a local or cloud-hosted REST API.
- Access the cloud API using a demonstration access token.

## Technology Stack

| Component              | Technology              |
| ---------------------- | ----------------------- |
| Frontend               | React Native            |
| Development platform   | Expo                    |
| Programming language   | JavaScript              |
| Navigation             | React Navigation        |
| State management       | React Context           |
| Local settings storage | AsyncStorage            |
| Backend                | Java 25 and Spring Boot |
| REST API security      | Spring Security         |
| Database               | PostgreSQL              |
| Containerization       | Docker                  |
| Backend cloud hosting  | Render                  |
| Cloud database         | Neon                    |
| Version control        | Git and GitHub          |

## Architecture

```mermaid
flowchart TD
    A["SportHub Mobile - React Native / Expo"]
    B["Centralized API Client"]
    C["Spring Boot REST API - Render"]
    D["PostgreSQL - Neon"]

    A --> B
    B -->|HTTPS and Bearer token| C
    C -->|Spring Data JPA and TLS| D
```

The application separates presentation, configuration, navigation, application settings and API communication.

The centralized API client handles HTTP requests, demonstration access tokens, request timeouts and API errors.

## Backend Repository

The backend is maintained in a separate repository:

[SportHub Booking API](https://github.com/Wytse-Maker/sporthub-booking-api)

Cloud API base URL:

https://sporthub-booking-api.onrender.com

## Project Structure

```text
sporthub-mobile/
├── src/
│   ├── config/
│   ├── context/
│   ├── i18n/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   └── theme/
├── App.js
├── .env.example
├── package.json
└── README.md
```

## Installation

### Prerequisites

- Node.js and npm
- Git
- A web browser
- Expo Go for compatible physical mobile device testing
- Docker if using the local backend

### Install dependencies

```bash
git clone https://github.com/Wytse-Maker/sporthub-mobile.git
cd sporthub-mobile
npm install
```

## Environment Configuration

The application uses `EXPO_PUBLIC_API_BASE_URL` to determine which backend to connect to.

Create a `.env.local` file in the project root using `.env.example` as a reference.

The `.env.local` file is excluded from version control.

### Local Backend

For local browser development:

```properties
EXPO_PUBLIC_API_BASE_URL=http://localhost:8080
```

Start the backend using the instructions in the SportHub Booking API repository.

The local Docker backend does not require the demonstration access token.

### Cloud Backend

For connecting to the deployed backend:

```properties
EXPO_PUBLIC_API_BASE_URL=https://sporthub-booking-api.onrender.com
```

When the cloud API is configured, the application automatically displays the Demo Access Screen.

Restart Expo after changing the environment configuration.

## Running the Application

### Web Browser

```bash
npx expo start --web --port 8081 --clear
```

Open the application at:

http://localhost:8081

Port 8081 is included in the backend's permitted local CORS origins.

### Physical Mobile Device

```bash
npx expo start
```

Open the application using a compatible version of Expo Go and scan the QR code.

For cloud-connected development, configure the cloud API base URL.

For local backend development on a physical device, the backend must be accessible over a trusted local network. Replace the example address with the computer's actual local IP address.

```properties
EXPO_PUBLIC_API_BASE_URL=http://YOUR_LOCAL_IP:8080
```

The default local Docker configuration binds the backend to localhost and therefore requires a separate LAN-accessible configuration for physical device testing.

## Cloud Demonstration Access

The deployed backend is protected by a shared demonstration Bearer token.

To access the cloud application:

1. Configure the cloud API base URL.
2. Start the frontend.
3. Enter the demonstration access token.
4. Select Connect.
5. Wait for successful authentication.

The demonstration access token is provided privately to authorized reviewers.

The token is validated by the backend and retained only in application memory. It is not stored permanently in AsyncStorage or included in the frontend source code.

Restarting or reloading the application requires the token to be entered again.

Never include access tokens in:

- Git repositories
- Frontend source code
- EXPO_PUBLIC environment variables
- Public documentation
- Screenshots or application logs

## Cloud Hosting Limitations

The backend uses a free Render web service and a Neon PostgreSQL database.

The cloud server may enter an inactive state when it is not being used. The first request after inactivity can therefore take several minutes.

The application displays a connection indicator while waiting for the server.

The API client uses:

| Environment   | Request timeout |
| ------------- | --------------- |
| Local backend | 30 seconds      |
| Cloud backend | 240 seconds     |

The cloud configuration is intended for educational demonstrations and does not provide production-level availability guarantees.

The frontend itself runs through Expo during development and demonstration.

## Code Quality

Run the linter:

```bash
npm run lint
```

Check Expo dependency compatibility:

```bash
npx expo install --check
```

Check the project configuration:

```bash
npx expo-doctor
```

## Manual Testing

### Verified Web Integration - 31 December 2026

| Test                                  | Result |
| ------------------------------------- | ------ |
| Local backend compatibility           | Passed |
| Cloud demonstration access screen     | Passed |
| Invalid token format validation       | Passed |
| Invalid token rejected by the backend | Passed |
| Valid demonstration access token      | Passed |
| Cloud event retrieval                 | Passed |
| Ticket availability                   | Passed |
| Booking creation                      | Passed |
| Booking retrieval                     | Passed |
| Booking cancellation                  | Passed |
| ESLint validation                     | Passed |

The physical Android cloud integration requires a separate verification.

## Security and Known Limitations

- The cloud backend uses a shared demonstration access token.
- The application uses a predefined demonstration user.
- Individual user accounts and registration are not implemented.
- Demonstration access is not equivalent to individual authentication and resource-level authorization.
- HTTPS is used for cloud API communication.
- User settings are stored locally, but the access token is not persisted.
- Real payment processing is not implemented.
- The application is intended for educational and portfolio demonstrations, not production use.

## Possible Future Improvements

- Individual user authentication and authorization.
- Secure session management.
- Automated frontend integration tests.
- Improved error recovery.
- Production-ready deployment and monitoring.
- Real payment integration.

## Author

**Wytse Van Stichel**

Cross-platform application and backend development portfolio project.
