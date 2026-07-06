# Onboarding Flow

A React + TypeScript onboarding application with login, multi-step onboarding, Redux state management, and localStorage persistence.

## Features

- **Login** — Front-end authentication
- **4-Step Onboarding**
  1. Personal Profile (name, age, email, profile picture)
  2. Favorite Songs (dynamic list with Formik)
  3. Payment Information (card number, expiry, CVV)
  4. Success confirmation
- **Home Page** — Welcome screen after onboarding completion
- **Redux** — Centralized state for auth and onboarding data
- **localStorage Persistence** — Resume from last step after browser close; redirect to home if already completed

## Tech Stack

- React 19 + TypeScript
- Vite
- Redux Toolkit + React-Redux
- Formik
- React Router v7
- Tailwind CSS

## Getting Started

```bash
npm install
npm run dev
```

## Persistence Behavior

- Auth state and onboarding progress are saved to `localStorage` on every update
- Returning users who completed onboarding are sent directly to `/home` after login
- Incomplete onboarding resumes at the saved step
