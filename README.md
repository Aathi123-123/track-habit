# Habit Tracker

A modern, responsive website-based habit tracking application focused on simplicity, consistency, and long-term habit sustainability.

## Features

- **Daily Check-in**: Easy one-tap habit completion.
- **Analytics**: Weekly progress charts and stats.
- **Theme System**: Dark and Light mode support with system detection.
- **Mobile-First**: Designed with a responsive bottom navigation for ease of use on mobile devices.
- **Mock Data**: Pre-loaded with sample habits to demonstrate functionality.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Charts**: Recharts
- **Icons**: Lucide React
- **Themes**: Next-themes

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components (HabitCard, Charts, ThemeToggle).
- `lib/`: Utility functions and clients (Supabase, utils).
- `types/`: TypeScript definitions.

## Future Integration

- **Supabase**: Configure `lib/supabase.ts` and environment variables for real authentication and database sync.
