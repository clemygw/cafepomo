import { useState, useEffect } from 'react'
import { useTheme } from '../contexts'

/**
 * CustomDurationModal Component - Popup for setting custom durations
 * Inspired by Monkeytype's modal design
 */
function CustomDurationModal({ isOpen, onClose, onSave, currentDuration }) {
  const { themeColors } = useTheme()
  const [workMinutes, setWorkMinutes] = useState(currentDuration.work)
  const [breakMinutes, setBreakMinutes] = useState(currentDuration.break)

  // Update local state when modal opens or currentDuration changes
  useEffect(() => {
    if (isOpen) {
      setWorkMinutes(currentDuration.work)
      setBreakMinutes(currentDuration.break)
    }
  }, [isOpen, currentDuration])

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  const handleSave = () => {
    const work = parseInt(workMinutes) || 25
    const breakTime = parseInt(breakMinutes) || 5

    // Validate ranges
    if (work < 1 || work > 120) {
      alert('Work duration must be between 1 and 120 minutes')
      return
    }
    if (breakTime < 1 || breakTime > 60) {
      alert('Break duration must be between 1 and 60 minutes')
      return
    }

    onSave(work, breakTime)
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 transition-opacity duration-300"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        }}
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="relative w-full max-w-md rounded-xl shadow-2xl p-8 transform transition-all duration-300"
          style={{
            backgroundColor: '#232323',
            border: `1px solid #333`,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg transition-all duration-200 hover:scale-110"
            style={{ color: themeColors.secondary }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Title */}
          <h2
            className="text-2xl font-bold mb-2"
            style={{ color: themeColors.text }}
          >
            Custom Duration
          </h2>
          <p className="text-sm mb-8" style={{ color: themeColors.secondary }}>
            Set your custom focus and break durations
          </p>

          {/* Input fields */}
          <div className="space-y-6">
            {/* Work duration input */}
            <div>
              <label
                className="block text-sm font-medium mb-2"
                style={{ color: themeColors.text }}
                htmlFor="work-duration"
              >
                Focus Duration (minutes)
              </label>
              <input
                id="work-duration"
                type="number"
                min="1"
                max="120"
                value={workMinutes}
                onChange={(e) => setWorkMinutes(e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-lg font-mono focus:outline-none transition-all duration-200"
                style={{
                  backgroundColor: themeColors.bg,
                  color: themeColors.text,
                  border: `1px solid #333`,
                  boxShadow: 'none',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = themeColors.primary
                  e.target.style.boxShadow = `0 0 0 2px ${themeColors.primary}40`
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#333'
                  e.target.style.boxShadow = 'none'
                }}
                autoFocus
              />
              <p className="text-xs mt-1" style={{ color: themeColors.secondary }}>
                Between 1 and 120 minutes
              </p>
            </div>

            {/* Break duration input */}
            <div>
              <label
                className="block text-sm font-medium mb-2"
                style={{ color: themeColors.text }}
                htmlFor="break-duration"
              >
                Break Duration (minutes)
              </label>
              <input
                id="break-duration"
                type="number"
                min="1"
                max="60"
                value={breakMinutes}
                onChange={(e) => setBreakMinutes(e.target.value)}
                className="w-full px-4 py-3 rounded-lg text-lg font-mono focus:outline-none transition-all duration-200"
                style={{
                  backgroundColor: themeColors.bg,
                  color: themeColors.text,
                  border: `1px solid #333`,
                  boxShadow: 'none',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = themeColors.primary
                  e.target.style.boxShadow = `0 0 0 2px ${themeColors.primary}40`
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#333'
                  e.target.style.boxShadow = 'none'
                }}
              />
              <p className="text-xs mt-1" style={{ color: themeColors.secondary }}>
                Between 1 and 60 minutes
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-8">
            <button
              onClick={handleSave}
              className="flex-1 px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: themeColors.primary,
                color: '#000000',
              }}
            >
              Save
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: 'transparent',
                color: themeColors.secondary,
                border: `1px solid #333`,
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default CustomDurationModal
