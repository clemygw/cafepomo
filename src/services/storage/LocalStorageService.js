import IStorageService from './IStorageService.js'
import {
  calculateStats,
  validateSession,
  validateTheme,
  createDefaultStats,
  createDefaultTheme,
} from '../../utils/storage.js'

/**
 * LocalStorage implementation of IStorageService
 *
 * Stores all data in browser's localStorage with the following keys:
 * - pomotype_sessions: Array of sessions
 * - pomotype_stats: Aggregate statistics
 * - pomotype_theme: Theme settings
 */
class LocalStorageService extends IStorageService {
  constructor() {
    super()
    this.KEYS = {
      SESSIONS: 'pomotype_sessions',
      STATS: 'pomotype_stats',
      THEME: 'pomotype_theme',
    }
    this._initializeStorage()
  }

  /**
   * Initialize storage with default values if empty
   * @private
   */
  _initializeStorage() {
    try {
      if (!localStorage.getItem(this.KEYS.SESSIONS)) {
        localStorage.setItem(this.KEYS.SESSIONS, JSON.stringify([]))
      }
      if (!localStorage.getItem(this.KEYS.STATS)) {
        localStorage.setItem(
          this.KEYS.STATS,
          JSON.stringify(createDefaultStats())
        )
      }
      if (!localStorage.getItem(this.KEYS.THEME)) {
        localStorage.setItem(
          this.KEYS.THEME,
          JSON.stringify(createDefaultTheme())
        )
      }
    } catch (error) {
      console.error('Failed to initialize storage:', error)
    }
  }

  /**
   * Get item from localStorage with error handling
   * @private
   * @param {string} key - Storage key
   * @param {any} defaultValue - Default value if not found or error
   * @returns {any}
   */
  _getItem(key, defaultValue) {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error(`Failed to get ${key} from localStorage:`, error)
      return defaultValue
    }
  }

  /**
   * Set item in localStorage with error handling
   * @private
   * @param {string} key - Storage key
   * @param {any} value - Value to store
   * @returns {boolean} Success status
   */
  _setItem(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Failed to set ${key} in localStorage:`, error)
      return false
    }
  }

  /**
   * Get all sessions
   * @returns {Promise<import('../../types/session').Session[]>}
   */
  async getSessions() {
    const sessions = this._getItem(this.KEYS.SESSIONS, [])
    return sessions.filter(validateSession)
  }

  /**
   * Get a single session by ID
   * @param {string} id - Session ID
   * @returns {Promise<import('../../types/session').Session|null>}
   */
  async getSession(id) {
    const sessions = await this.getSessions()
    return sessions.find((s) => s.id === id) || null
  }

  /**
   * Save a new session
   * @param {import('../../types/session').Session} session - Session to save
   * @returns {Promise<import('../../types/session').Session>}
   */
  async saveSession(session) {
    if (!validateSession(session)) {
      throw new Error('Invalid session data')
    }

    const sessions = await this.getSessions()
    sessions.push(session)
    this._setItem(this.KEYS.SESSIONS, sessions)

    // Recalculate stats
    const currentStats = await this.getStats()
    const newStats = calculateStats(sessions, currentStats)
    await this.updateStats(newStats)

    return session
  }

  /**
   * Update an existing session
   * @param {string} id - Session ID
   * @param {Partial<import('../../types/session').Session>} updates - Fields to update
   * @returns {Promise<import('../../types/session').Session>}
   */
  async updateSession(id, updates) {
    const sessions = await this.getSessions()
    const index = sessions.findIndex((s) => s.id === id)

    if (index === -1) {
      throw new Error(`Session with id ${id} not found`)
    }

    const updatedSession = { ...sessions[index], ...updates }

    if (!validateSession(updatedSession)) {
      throw new Error('Invalid session data after update')
    }

    sessions[index] = updatedSession
    this._setItem(this.KEYS.SESSIONS, sessions)

    // Recalculate stats
    const currentStats = await this.getStats()
    const newStats = calculateStats(sessions, currentStats)
    await this.updateStats(newStats)

    return updatedSession
  }

  /**
   * Delete a session by ID
   * @param {string} id - Session ID
   * @returns {Promise<boolean>}
   */
  async deleteSession(id) {
    const sessions = await this.getSessions()
    const filteredSessions = sessions.filter((s) => s.id !== id)

    if (filteredSessions.length === sessions.length) {
      return false // Session not found
    }

    this._setItem(this.KEYS.SESSIONS, filteredSessions)

    // Recalculate stats
    const currentStats = await this.getStats()
    const newStats = calculateStats(filteredSessions, currentStats)
    await this.updateStats(newStats)

    return true
  }

  /**
   * Get aggregate statistics
   * @returns {Promise<import('../../types/session').Stats>}
   */
  async getStats() {
    return this._getItem(this.KEYS.STATS, createDefaultStats())
  }

  /**
   * Update statistics
   * @param {Partial<import('../../types/session').Stats>} stats - Stats to update
   * @returns {Promise<import('../../types/session').Stats>}
   */
  async updateStats(stats) {
    const currentStats = await this.getStats()
    const updatedStats = {
      ...currentStats,
      ...stats,
      updatedAt: Date.now(),
    }
    this._setItem(this.KEYS.STATS, updatedStats)
    return updatedStats
  }

  /**
   * Get theme settings
   * @returns {Promise<import('../../types/session').Theme>}
   */
  async getTheme() {
    const theme = this._getItem(this.KEYS.THEME, createDefaultTheme())
    return validateTheme(theme) ? theme : createDefaultTheme()
  }

  /**
   * Save theme settings
   * @param {import('../../types/session').Theme} theme - Theme to save
   * @returns {Promise<import('../../types/session').Theme>}
   */
  async saveTheme(theme) {
    if (!validateTheme(theme)) {
      throw new Error('Invalid theme data')
    }

    const updatedTheme = {
      ...theme,
      updatedAt: Date.now(),
    }

    this._setItem(this.KEYS.THEME, updatedTheme)
    return updatedTheme
  }

  /**
   * Clear all data (use with caution)
   * @returns {Promise<void>}
   */
  async clearAll() {
    try {
      localStorage.removeItem(this.KEYS.SESSIONS)
      localStorage.removeItem(this.KEYS.STATS)
      localStorage.removeItem(this.KEYS.THEME)
      this._initializeStorage()
    } catch (error) {
      console.error('Failed to clear storage:', error)
      throw error
    }
  }

  /**
   * Export all data
   * @returns {Promise<import('../../types/session').AppData>}
   */
  async exportData() {
    const sessions = await this.getSessions()
    const stats = await this.getStats()
    const theme = await this.getTheme()

    return {
      sessions,
      stats,
      theme,
    }
  }

  /**
   * Import data (replaces existing data)
   * @param {import('../../types/session').AppData} data - Data to import
   * @returns {Promise<void>}
   */
  async importData(data) {
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid import data')
    }

    const { sessions = [], stats, theme } = data

    // Validate all sessions
    const validSessions = sessions.filter(validateSession)
    if (validSessions.length !== sessions.length) {
      console.warn(
        `${sessions.length - validSessions.length} invalid sessions were skipped during import`
      )
    }

    // Import sessions
    this._setItem(this.KEYS.SESSIONS, validSessions)

    // Import or recalculate stats
    if (stats) {
      this._setItem(this.KEYS.STATS, stats)
    } else {
      const currentStats = await this.getStats()
      const newStats = calculateStats(validSessions, currentStats)
      this._setItem(this.KEYS.STATS, newStats)
    }

    // Import or use default theme
    if (theme && validateTheme(theme)) {
      this._setItem(this.KEYS.THEME, theme)
    } else {
      this._setItem(this.KEYS.THEME, createDefaultTheme())
    }
  }
}

export default LocalStorageService
