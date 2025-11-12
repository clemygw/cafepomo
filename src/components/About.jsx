import { useState, useEffect } from 'react'
import { useStorage, useTheme } from '../contexts'

/**
 * About/Info Component - Statistics and information about the app
 */
function About() {
  const { themeColors } = useTheme()
  const storage = useStorage()
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const loadStats = async () => {
      const currentStats = await storage.getStats()
      setStats(currentStats)
    }
    loadStats()
  }, [storage])

  // Convert milliseconds to minutes
  const msToMinutes = (ms) => Math.floor(ms / 1000 / 60)

  return (
    <div
      className="min-h-screen px-8 py-12 scrollable-content"
      style={{ backgroundColor: themeColors.bg }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1
            className="text-3xl font-bold mb-4"
            style={{ color: themeColors.primary }}
          >
            pomotype
          </h1>
          <p className="text-sm" style={{ color: themeColors.secondary }}>
            A minimalistic Pomodoro timer inspired by Monkeytype.
          </p>
        </div>

        {/* Statistics Section */}
        {stats && (
          <div className="mb-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Total Sessions */}
              <div className="text-center">
                <div className="text-xs uppercase mb-3" style={{ color: themeColors.secondary }}>
                  total sessions completed
                </div>
                <div className="text-6xl font-bold mb-2" style={{ color: themeColors.text }}>
                  {stats.totalSessions}
                </div>
                <div className="text-sm" style={{ color: themeColors.secondary }}>
                  sessions
                </div>
              </div>

              {/* Total Focus Time */}
              <div className="text-center">
                <div className="text-xs uppercase mb-3" style={{ color: themeColors.secondary }}>
                  total focus time
                </div>
                <div className="text-6xl font-bold mb-2" style={{ color: themeColors.text }}>
                  {msToMinutes(stats.totalFocusTime)}
                </div>
                <div className="text-sm" style={{ color: themeColors.secondary }}>
                  minutes
                </div>
              </div>

              {/* Total Break Time */}
              <div className="text-center">
                <div className="text-xs uppercase mb-3" style={{ color: themeColors.secondary }}>
                  total break time
                </div>
                <div className="text-6xl font-bold mb-2" style={{ color: themeColors.text }}>
                  {msToMinutes(stats.totalBreakTime)}
                </div>
                <div className="text-sm" style={{ color: themeColors.secondary }}>
                  minutes
                </div>
              </div>
            </div>

            {/* Streaks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Current Streak */}
              <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#232323' }}>
                <div className="text-xs uppercase mb-3" style={{ color: themeColors.secondary }}>
                  current streak
                </div>
                <div className="text-4xl font-bold" style={{ color: themeColors.primary }}>
                  {stats.currentStreak}
                </div>
                <div className="text-sm mt-2" style={{ color: themeColors.secondary }}>
                  {stats.currentStreak === 1 ? 'day' : 'days'}
                </div>
              </div>

              {/* Longest Streak */}
              <div className="text-center p-6 rounded-lg" style={{ backgroundColor: '#232323' }}>
                <div className="text-xs uppercase mb-3" style={{ color: themeColors.secondary }}>
                  longest streak
                </div>
                <div className="text-4xl font-bold" style={{ color: themeColors.primary }}>
                  {stats.longestStreak}
                </div>
                <div className="text-sm mt-2" style={{ color: themeColors.secondary }}>
                  {stats.longestStreak === 1 ? 'day' : 'days'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* About Section */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: themeColors.secondary }}
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            <h2 className="text-2xl font-bold" style={{ color: themeColors.text }}>
              about
            </h2>
          </div>

          <div className="space-y-6" style={{ color: themeColors.text }}>
            <p className="leading-relaxed">
              Pomotype is a minimalistic and customizable Pomodoro timer. It helps you maintain focus
              and productivity through timed work and break sessions. The app features a clean interface,
              keyboard shortcuts, customizable durations, and session tracking.
            </p>

            <p className="leading-relaxed">
              Pomotype attempts to emulate the experience of focused work sessions by providing a
              distraction-free interface. The UI fades away when the timer is running, allowing you to
              concentrate fully on your task. Move your mouse to bring back the controls.
            </p>

            <p className="leading-relaxed">
              Use the timer to build consistent work habits, track your progress, and improve your focus
              over time. Your session data is stored locally and can be exported or synced to Supabase
              in the future.
            </p>
          </div>

          {/* Features */}
          <div className="mt-12">
            <h3 className="text-lg font-bold mb-4" style={{ color: themeColors.secondary }}>
              features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div style={{ color: themeColors.primary }}>•</div>
                <div style={{ color: themeColors.text }}>
                  Customizable work and break durations (25/5, 50/10, or custom)
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div style={{ color: themeColors.primary }}>•</div>
                <div style={{ color: themeColors.text }}>
                  Keyboard shortcuts for quick control (Space, Esc, Arrow keys)
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div style={{ color: themeColors.primary }}>•</div>
                <div style={{ color: themeColors.text }}>
                  Auto-hide UI during active sessions for distraction-free focus
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div style={{ color: themeColors.primary }}>•</div>
                <div style={{ color: themeColors.text }}>
                  Session tracking and statistics with streak counting
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div style={{ color: themeColors.primary }}>•</div>
                <div style={{ color: themeColors.text }}>
                  Local data storage with optional sound notifications
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div style={{ color: themeColors.primary }}>•</div>
                <div style={{ color: themeColors.text }}>
                  Clean, minimal interface inspired by Monkeytype
                </div>
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="mt-12">
            <h3 className="text-lg font-bold mb-4" style={{ color: themeColors.secondary }}>
              keyboard shortcuts
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <kbd
                  className="px-3 py-1 rounded text-sm font-mono"
                  style={{
                    backgroundColor: '#232323',
                    color: themeColors.text,
                    border: `1px solid ${themeColors.secondary}40`,
                  }}
                >
                  Space
                </kbd>
                <span style={{ color: themeColors.text }}>Start / Pause timer</span>
              </div>
              <div className="flex items-center gap-4">
                <kbd
                  className="px-3 py-1 rounded text-sm font-mono"
                  style={{
                    backgroundColor: '#232323',
                    color: themeColors.text,
                    border: `1px solid ${themeColors.secondary}40`,
                  }}
                >
                  Esc
                </kbd>
                <span style={{ color: themeColors.text }}>Reset timer</span>
              </div>
              <div className="flex items-center gap-4">
                <kbd
                  className="px-3 py-1 rounded text-sm font-mono"
                  style={{
                    backgroundColor: '#232323',
                    color: themeColors.text,
                    border: `1px solid ${themeColors.secondary}40`,
                  }}
                >
                  →
                </kbd>
                <span style={{ color: themeColors.text }}>Skip to next session</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
