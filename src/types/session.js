/**
 * @typedef {'work' | 'break'} SessionType
 */

/**
 * @typedef {Object} Session
 * @property {string} id - Unique identifier (UUID)
 * @property {number} startTime - Start timestamp (milliseconds)
 * @property {number} endTime - End timestamp (milliseconds)
 * @property {number} duration - Actual duration in milliseconds
 * @property {SessionType} type - Type of session
 * @property {boolean} completed - Whether session was completed or skipped
 * @property {number} createdAt - Creation timestamp (milliseconds)
 */

/**
 * @typedef {Object} Stats
 * @property {number} totalSessions - Total number of completed sessions
 * @property {number} totalFocusTime - Total focus time in milliseconds
 * @property {number} totalBreakTime - Total break time in milliseconds
 * @property {number} currentStreak - Current consecutive days with sessions
 * @property {number} longestStreak - Longest consecutive days streak
 * @property {number|null} lastSessionDate - Timestamp of last session (date only)
 * @property {number} createdAt - Stats creation timestamp
 * @property {number} updatedAt - Last update timestamp
 */

/**
 * @typedef {Object} ThemeColors
 * @property {string} background - Background color
 * @property {string} text - Text color
 * @property {string} primary - Primary accent color
 * @property {string} secondary - Secondary accent color
 * @property {string} error - Error color
 */

/**
 * @typedef {Object} Theme
 * @property {string} selectedTheme - Name of the selected theme (e.g., 'monochrome', 'dark', 'custom')
 * @property {ThemeColors|null} customColors - Custom color overrides (null if using preset)
 * @property {number} updatedAt - Last update timestamp
 */

/**
 * @typedef {Object} AppData
 * @property {Session[]} sessions - Array of all sessions
 * @property {Stats} stats - Aggregate statistics
 * @property {Theme} theme - Theme settings
 */

export {}
