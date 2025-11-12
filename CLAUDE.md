# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Pomotype is a React application built with Vite. It uses React 19.1.1 and is configured with Tailwind CSS v4 for styling.

## Development Commands

```bash
# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Technology Stack

- **Build Tool**: Vite 7.1.7 with @vitejs/plugin-react (uses Babel for Fast Refresh)
- **Framework**: React 19.1.1 with React DOM 19.1.1
- **Styling**: Tailwind CSS 4.1.16 with Autoprefixer and PostCSS
- **Linting**: ESLint 9.36.0 with react-hooks and react-refresh plugins
- **Module System**: ES modules (type: "module" in package.json)

## Code Structure

- `src/main.jsx` - Application entry point that renders the root component with StrictMode
- `src/App.jsx` - Main App component
- `src/index.css` - Global styles (likely includes Tailwind directives)
- `src/App.css` - Component-specific styles
- `src/assets/` - Static assets (images, icons, etc.)
- `public/` - Public static files served at root
- `index.html` - HTML template with root div and module script

### Storage Architecture

The app uses an abstraction layer for data persistence, designed for easy migration from localStorage to Supabase:

```
src/
├── types/
│   └── session.js              # JSDoc type definitions (Session, Stats, Theme, AppData)
├── services/storage/
│   ├── IStorageService.js      # Abstract interface defining storage contract
│   ├── LocalStorageService.js  # localStorage implementation
│   └── index.js
├── contexts/
│   └── StorageContext.jsx      # React context + useStorage() hook
└── utils/
    └── storage.js              # Helpers (generateId, calculateStats, validators)
```

**Key Concepts:**

- **IStorageService**: Abstract class defining the storage interface. All implementations must extend this.
- **LocalStorageService**: Current implementation using browser localStorage
- **StorageProvider**: React context provider that wraps the app (add to main.jsx)
- **useStorage()**: Hook to access storage methods in any component

**Data Model:**

- **Sessions**: Array of work/break sessions with timestamps, duration, completion status
- **Stats**: Aggregated data (total sessions, focus time, streaks) auto-calculated from sessions
- **Theme**: Theme name and optional custom color overrides

**localStorage Keys:**
- `pomotype_sessions` - Session history array
- `pomotype_stats` - Aggregate statistics object
- `pomotype_theme` - Theme settings object

**To migrate to Supabase:**

1. Create `SupabaseStorageService.js` extending `IStorageService`
2. Implement the same methods using Supabase client
3. Swap `LocalStorageService` for `SupabaseStorageService` in `StorageProvider`
4. No other code changes needed

## ESLint Configuration

The project uses ESLint's flat config format (eslint.config.js):
- Extends recommended JS config, React Hooks recommended-latest, and React Refresh Vite config
- Targets browser globals with ES2020/latest
- Custom rule: `no-unused-vars` ignores variables matching `^[A-Z_]` pattern
- Ignores `dist` directory

## Notes

- This is a Pomodoro timer app inspired by Monkeytype's design aesthetic
- Storage layer is implemented and ready for use; UI features are pending
- React Compiler is not enabled
- Uses JSX files (.jsx) with JSDoc type annotations rather than TypeScript
- Storage automatically calculates stats and handles data validation
