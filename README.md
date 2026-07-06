# Onboarding Flow

A React + TypeScript onboarding application with login, multi-step onboarding, Redux state management, and localStorage persistence.

## Features

- **Login** — Front-end authentication with demo credentials (`user123` / `password123`)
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
- Tailwind CSS v4

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Demo Credentials

| Field    | Value         |
|----------|---------------|
| Username | `user123`     |
| Password | `password123` |

## Project Structure

```
src/
├── components/       # Reusable UI (ProtectedRoute, OnboardingLayout, etc.)
├── pages/            # Login, Home, and onboarding step pages
├── store/            # Redux store, slices, and typed hooks
├── types/            # TypeScript interfaces and constants
└── utils/            # localStorage helpers
```

## Scripts

| Command         | Description              |
|-----------------|--------------------------|
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run preview` | Preview production build |

## Persistence Behavior

- Auth state and onboarding progress are saved to `localStorage` on every update
- Returning users who completed onboarding are sent directly to `/home` after login
- Incomplete onboarding resumes at the saved step
