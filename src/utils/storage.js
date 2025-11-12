/**
 * Storage utility functions
 */

/**
 * Generate a UUID v4
 * @returns {string} UUID string
 */
export function generateId() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * Get the start of day timestamp for a given date
 * @param {number} timestamp - Timestamp in milliseconds
 * @returns {number} Start of day timestamp
 */
export function getStartOfDay(timestamp) {
  const date = new Date(timestamp)
  date.setHours(0, 0, 0, 0)
  return date.getTime()
}

/**
 * Calculate statistics from sessions array
 * @param {import('../types/session').Session[]} sessions - Array of sessions
 * @param {import('../types/session').Stats} currentStats - Current stats (for streak calculation)
 * @returns {import('../types/session').Stats}
 */
export function calculateStats(sessions, currentStats) {
  const now = Date.now()
  const completedSessions = sessions.filter((s) => s.completed)

  // Calculate totals
  const totalSessions = completedSessions.length
  const totalFocusTime = completedSessions
    .filter((s) => s.type === 'work')
    .reduce((sum, s) => sum + s.duration, 0)
  const totalBreakTime = completedSessions
    .filter((s) => s.type === 'break')
    .reduce((sum, s) => sum + s.duration, 0)

  // Calculate streaks
  const sessionDates = completedSessions
    .map((s) => getStartOfDay(s.createdAt))
    .sort((a, b) => b - a) // Sort descending (newest first)

  const uniqueDates = [...new Set(sessionDates)]

  let currentStreak = 0
  let longestStreak = currentStats?.longestStreak || 0
  const oneDayMs = 24 * 60 * 60 * 1000

  if (uniqueDates.length > 0) {
    const today = getStartOfDay(now)
    const yesterday = today - oneDayMs

    // Check if there's a session today or yesterday
    if (uniqueDates[0] === today || uniqueDates[0] === yesterday) {
      currentStreak = 1
      let expectedDate = uniqueDates[0] - oneDayMs

      // Count consecutive days
      for (let i = 1; i < uniqueDates.length; i++) {
        if (uniqueDates[i] === expectedDate) {
          currentStreak++
          expectedDate -= oneDayMs
        } else {
          break
        }
      }
    }

    // Calculate longest streak from all sessions
    let tempStreak = 1
    for (let i = 1; i < uniqueDates.length; i++) {
      if (uniqueDates[i] === uniqueDates[i - 1] - oneDayMs) {
        tempStreak++
        longestStreak = Math.max(longestStreak, tempStreak)
      } else {
        tempStreak = 1
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak, currentStreak)
  }

  const lastSessionDate = uniqueDates.length > 0 ? uniqueDates[0] : null

  return {
    totalSessions,
    totalFocusTime,
    totalBreakTime,
    currentStreak,
    longestStreak,
    lastSessionDate,
    createdAt: currentStats?.createdAt || now,
    updatedAt: now,
  }
}

/**
 * Validate a session object
 * @param {any} session - Object to validate
 * @returns {boolean}
 */
export function validateSession(session) {
  if (!session || typeof session !== 'object') return false

  const requiredFields = [
    'id',
    'startTime',
    'endTime',
    'duration',
    'type',
    'completed',
    'createdAt',
  ]

  for (const field of requiredFields) {
    if (!(field in session)) return false
  }

  if (typeof session.id !== 'string') return false
  if (typeof session.startTime !== 'number') return false
  if (typeof session.endTime !== 'number') return false
  if (typeof session.duration !== 'number') return false
  if (session.type !== 'work' && session.type !== 'break') return false
  if (typeof session.completed !== 'boolean') return false
  if (typeof session.createdAt !== 'number') return false

  return true
}

/**
 * Validate a theme object
 * @param {any} theme - Object to validate
 * @returns {boolean}
 */
export function validateTheme(theme) {
  if (!theme || typeof theme !== 'object') return false

  if (!theme.selectedTheme || typeof theme.selectedTheme !== 'string')
    return false
  if (typeof theme.updatedAt !== 'number') return false

  // If customColors exists, validate it
  if (theme.customColors !== null) {
    if (typeof theme.customColors !== 'object') return false

    const colorFields = ['background', 'text', 'primary', 'secondary', 'error']
    for (const field of colorFields) {
      if (
        !(field in theme.customColors) ||
        typeof theme.customColors[field] !== 'string'
      ) {
        return false
      }
    }
  }

  return true
}

/**
 * Create default stats object
 * @returns {import('../types/session').Stats}
 */
export function createDefaultStats() {
  const now = Date.now()
  return {
    totalSessions: 0,
    totalFocusTime: 0,
    totalBreakTime: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastSessionDate: null,
    createdAt: now,
    updatedAt: now,
  }
}

/**
 * Create default theme object
 * @returns {import('../types/session').Theme}
 */
export function createDefaultTheme() {
  return {
    selectedTheme: 'monochrome',
    customColors: null,
    updatedAt: Date.now(),
  }
}
