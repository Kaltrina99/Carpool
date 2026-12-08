# Carpool

Carpool is an Expo/React Native prototype for browsing, creating, and joining
rides. Ride data and join notifications are stored in Redux for the current app
session only.

## Getting started

Install the dependencies and start the Expo development server:

```sh
npm install
npm start
```

Use the Expo CLI prompts to open the app on a simulator or device. The project
uses Expo SDK 37 and its matching React Native dependencies.

## Demo limitations

Authentication is not connected; the welcome screen explicitly continues in
demo mode. There is no backend, persistent storage, user account, or real
booking. Changes disappear when the app restarts. Do not use this prototype to
coordinate real rides or collect personal information.
