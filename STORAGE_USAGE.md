# Storage System Usage Guide

This guide shows how to use the storage system in your Pomotype app.

## Setup

First, wrap your app with the `StorageProvider` in `src/main.jsx`:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { StorageProvider } from './contexts'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StorageProvider>
      <App />
    </StorageProvider>
  </StrictMode>,
)
```

## Using Storage in Components

### Example: Saving a Session

```jsx
import { useStorage } from './contexts'
import { generateId } from './utils'

function Timer() {
  const storage = useStorage()

  const handleCompleteSession = async () => {
    const session = {
      id: generateId(),
      startTime: Date.now() - 25 * 60 * 1000, // 25 minutes ago
      endTime: Date.now(),
      duration: 25 * 60 * 1000,
      type: 'work',
      completed: true,
      createdAt: Date.now(),
    }

    try {
      await storage.saveSession(session)
      console.log('Session saved!')
    } catch (error) {
      console.error('Failed to save session:', error)
    }
  }

  return <button onClick={handleCompleteSession}>Complete Session</button>
}
```

### Example: Displaying Stats

```jsx
import { useStorage } from './contexts'
import { useState, useEffect } from 'react'

function StatsDisplay() {
  const storage = useStorage()
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const loadStats = async () => {
      const currentStats = await storage.getStats()
      setStats(currentStats)
    }
    loadStats()
  }, [storage])

  if (!stats) return <div>Loading...</div>

  return (
    <div>
      <h2>Your Stats</h2>
      <p>Total Sessions: {stats.totalSessions}</p>
      <p>Focus Time: {Math.floor(stats.totalFocusTime / 1000 / 60)} minutes</p>
      <p>Current Streak: {stats.currentStreak} days</p>
      <p>Longest Streak: {stats.longestStreak} days</p>
    </div>
  )
}
```

### Example: Theme Settings

```jsx
import { useStorage } from './contexts'
import { useState, useEffect } from 'react'

function ThemeSelector() {
  const storage = useStorage()
  const [theme, setTheme] = useState(null)

  useEffect(() => {
    const loadTheme = async () => {
      const currentTheme = await storage.getTheme()
      setTheme(currentTheme)
    }
    loadTheme()
  }, [storage])

  const handleThemeChange = async (themeName) => {
    try {
      const newTheme = {
        selectedTheme: themeName,
        customColors: null,
        updatedAt: Date.now(),
      }
      await storage.saveTheme(newTheme)
      setTheme(newTheme)
    } catch (error) {
      console.error('Failed to save theme:', error)
    }
  }

  return (
    <div>
      <button onClick={() => handleThemeChange('monochrome')}>Monochrome</button>
      <button onClick={() => handleThemeChange('dark')}>Dark</button>
      <button onClick={() => handleThemeChange('light')}>Light</button>
      <p>Current theme: {theme?.selectedTheme}</p>
    </div>
  )
}
```

### Example: Viewing Session History

```jsx
import { useStorage } from './contexts'
import { useState, useEffect } from 'react'

function SessionHistory() {
  const storage = useStorage()
  const [sessions, setSessions] = useState([])

  useEffect(() => {
    const loadSessions = async () => {
      const allSessions = await storage.getSessions()
      // Sort by most recent first
      const sorted = allSessions.sort((a, b) => b.createdAt - a.createdAt)
      setSessions(sorted)
    }
    loadSessions()
  }, [storage])

  return (
    <div>
      <h2>Session History</h2>
      {sessions.map((session) => (
        <div key={session.id}>
          <span>{session.type === 'work' ? '🔴' : '🟢'}</span>
          <span>{new Date(session.createdAt).toLocaleString()}</span>
          <span>{Math.floor(session.duration / 1000 / 60)} min</span>
          <span>{session.completed ? '✓' : '✗'}</span>
        </div>
      ))}
    </div>
  )
}
```

## Available Storage Methods

### Session Methods
- `getSessions()` - Get all sessions
- `getSession(id)` - Get single session by ID
- `saveSession(session)` - Save new session (auto-updates stats)
- `updateSession(id, updates)` - Update existing session
- `deleteSession(id)` - Delete session by ID

### Stats Methods
- `getStats()` - Get current stats
- `updateStats(stats)` - Manually update stats (usually auto-calculated)

### Theme Methods
- `getTheme()` - Get current theme
- `saveTheme(theme)` - Save theme settings

### Utility Methods
- `clearAll()` - Clear all data (caution!)
- `exportData()` - Export all data as JSON
- `importData(data)` - Import data from JSON

## Data Types

All types are defined in `src/types/session.js` with JSDoc annotations:

- **Session**: `{ id, startTime, endTime, duration, type, completed, createdAt }`
- **Stats**: `{ totalSessions, totalFocusTime, totalBreakTime, currentStreak, longestStreak, lastSessionDate, createdAt, updatedAt }`
- **Theme**: `{ selectedTheme, customColors, updatedAt }`

## Tips

1. **Auto-calculated Stats**: When you save/update/delete sessions, stats are automatically recalculated
2. **UUIDs**: Use `generateId()` from `src/utils` to create session IDs
3. **Validation**: All data is validated before saving. Invalid data will throw errors
4. **Error Handling**: Always wrap storage calls in try-catch blocks
5. **Async**: All storage methods are async and return Promises

## Migrating to Supabase

When you're ready to use Supabase:

1. Install Supabase client: `npm install @supabase/supabase-js`
2. Create `src/services/storage/SupabaseStorageService.js` extending `IStorageService`
3. Implement each method using Supabase queries
4. In `src/contexts/StorageContext.jsx`, change the default service:
   ```jsx
   import SupabaseStorageService from '../services/storage/SupabaseStorageService'
   const storage = useMemo(
     () => storageService || new SupabaseStorageService(),
     [storageService]
   )
   ```

That's it! No changes needed in your components.
