/* eslint-disable no-unused-vars */
/**
 * Storage Service Interface
 *
 * This abstract class defines the contract for storage implementations.
 * Extend this class to create LocalStorage, Supabase, or other storage backends.
 *
 * @abstract
 */
class IStorageService {
  /**
   * Get all sessions
   * @returns {Promise<import('../../types/session').Session[]>}
   */
  async getSessions() {
    throw new Error('Method not implemented')
  }

  /**
   * Get a single session by ID
   * @param {string} _id - Session ID
   * @returns {Promise<import('../../types/session').Session|null>}
   */
  async getSession(_id) {
    throw new Error('Method not implemented')
  }

  /**
   * Save a new session
   * @param {import('../../types/session').Session} _session - Session to save
   * @returns {Promise<import('../../types/session').Session>}
   */
  async saveSession(_session) {
    throw new Error('Method not implemented')
  }

  /**
   * Update an existing session
   * @param {string} _id - Session ID
   * @param {Partial<import('../../types/session').Session>} _updates - Fields to update
   * @returns {Promise<import('../../types/session').Session>}
   */
  async updateSession(_id, _updates) {
    throw new Error('Method not implemented')
  }

  /**
   * Delete a session by ID
   * @param {string} _id - Session ID
   * @returns {Promise<boolean>}
   */
  async deleteSession(_id) {
    throw new Error('Method not implemented')
  }

  /**
   * Get aggregate statistics
   * @returns {Promise<import('../../types/session').Stats>}
   */
  async getStats() {
    throw new Error('Method not implemented')
  }

  /**
   * Update statistics
   * @param {Partial<import('../../types/session').Stats>} _stats - Stats to update
   * @returns {Promise<import('../../types/session').Stats>}
   */
  async updateStats(_stats) {
    throw new Error('Method not implemented')
  }

  /**
   * Get theme settings
   * @returns {Promise<import('../../types/session').Theme>}
   */
  async getTheme() {
    throw new Error('Method not implemented')
  }

  /**
   * Save theme settings
   * @param {import('../../types/session').Theme} _theme - Theme to save
   * @returns {Promise<import('../../types/session').Theme>}
   */
  async saveTheme(_theme) {
    throw new Error('Method not implemented')
  }

  /**
   * Clear all data (use with caution)
   * @returns {Promise<void>}
   */
  async clearAll() {
    throw new Error('Method not implemented')
  }

  /**
   * Export all data
   * @returns {Promise<import('../../types/session').AppData>}
   */
  async exportData() {
    throw new Error('Method not implemented')
  }

  /**
   * Import data (replaces existing data)
   * @param {import('../../types/session').AppData} _data - Data to import
   * @returns {Promise<void>}
   */
  async importData(_data) {
    throw new Error('Method not implemented')
  }
}

export default IStorageService
