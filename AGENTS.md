# SportHub Mobile - Development Guidelines

## Project Overview

SportHub Mobile is a cross-platform sports event booking
application developed with React Native, Expo SDK 58
and JavaScript.

The application communicates with a Spring Boot REST API
backed by a PostgreSQL database.

## Architecture

- Use React Navigation for navigation.
- Use Native Stack and Bottom Tab navigators.
- Keep screens in src/screens.
- Keep reusable components in src/components.
- Keep API communication in src/services.
- Keep application configuration in src/config.
- Manage global settings through SettingsContext.
- Store translations in src/i18n.
- Maintain color themes in src/theme.

## Development Principles

- Follow Clean Code and Separation of Concerns.
- Avoid unnecessary duplication and dependencies.
- Use meaningful variable and function names.
- Prefer destructuring and property shorthand.
- Keep components focused on their responsibilities.
- Preserve existing functionality when refactoring.

## Cross-Platform Compatibility

- Support Android, iOS and web.
- Maintain responsive layouts.
- Support Light Mode and Dark Mode.
- Support English and Dutch.
- Preserve accessibility labels and states.

## API and Security

- Centralize HTTP requests in apiClient.js.
- Handle network and HTTP errors.
- Validate API responses where necessary.
- Never store secrets in EXPO_PUBLIC variables.
- Never commit local environment files.
- Keep the demo user ID centralized in demoConfig.js.
- Do not treat the demo user ID as authentication.
- Keep business rule enforcement in the backend.

## Expo and Dependencies

- Consult documentation matching the installed Expo SDK.
- Use npx expo install for Expo-compatible packages.
- Avoid unnecessary dependency upgrades.
- Never use npm audit fix --force without reviewing
  the consequences.

## Validation Commands

npm ci
npx expo start -c
npx expo install --check
npx expo-doctor
npx expo lint
npm audit

Run linting, compatibility checks and regression tests
before merging changes.

## Git Workflow

- Create a dedicated branch for each feature or fix.
- Use clear and descriptive commit messages.
- Review changes before committing.
- Test changes before merging into main.
- Use Pull Requests to integrate changes.
