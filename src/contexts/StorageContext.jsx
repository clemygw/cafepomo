import { createContext, useContext, useMemo } from 'react'
import { LocalStorageService } from '../services/storage'

/**
 * @typedef {Object} StorageContextValue
 * @property {import('../services/storage/IStorageService').default} storage - Storage service instance
 */

/**
 * Storage Context
 * Provides access to the storage service throughout the app
 */
const StorageContext = createContext(/** @type {StorageContextValue|null} */ (null))

/**
 * Storage Provider Component
 * Wraps the app and provides storage service access
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components
 * @param {import('../services/storage/IStorageService').default} [props.storageService] - Optional custom storage service (defaults to LocalStorageService)
 */
export function StorageProvider({ children, storageService }) {
  const storage = useMemo(
    () => storageService || new LocalStorageService(),
    [storageService]
  )

  const value = useMemo(() => ({ storage }), [storage])

  return (
    <StorageContext.Provider value={value}>{children}</StorageContext.Provider>
  )
}

/**
 * useStorage Hook
 * Access the storage service in any component
 *
 * @returns {import('../services/storage/IStorageService').default}
 *
 * @example
 * function MyComponent() {
 *   const storage = useStorage()
 *
 *   const handleSaveSession = async (session) => {
 *     await storage.saveSession(session)
 *   }
 *
 *   return <button onClick={handleSaveSession}>Save</button>
 * }
 */
export function useStorage() {
  const context = useContext(StorageContext)

  if (!context) {
    throw new Error('useStorage must be used within a StorageProvider')
  }

  return context.storage
}

// Note: Default export removed to comply with react-refresh/only-export-components
// Import as: import { StorageProvider, useStorage } from './contexts'
