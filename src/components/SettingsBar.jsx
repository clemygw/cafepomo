import { useState } from 'react'
import { useTheme } from '../contexts'

/**
 * SettingsBar Component - Floating settings bar above the timer
 * Displays preset durations and a button to open custom duration modal
 */
function SettingsBar({ selectedDuration, onDurationChange, onCustomClick }) {
  const { themeColors } = useTheme()
  const [autoStart, setAutoStart] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(50)

  const presets = [
    { work: 25, break: 5, label: '25/5' },
    { work: 50, break: 10, label: '50/10' },
  ]

  const isPresetActive = (preset) => {
    return (
      selectedDuration.work === preset.work &&
      selectedDuration.break === preset.break
    )
  }

  // Check if any preset is active (if not, custom is active)
  const isCustomActive = !presets.some((preset) => isPresetActive(preset))

  return (
    <div
      className="flex items-center gap-6 px-5 py-2 rounded-xl shadow-lg"
      style={{
        backgroundColor: '#141414',
        border: `1px solid ${themeColors.secondary}20`,
      }}
    >
      {/* Auto-start section */}
      <div className="flex items-center gap-3">
        {/* Auto-start icon (double chevron) */}
        <div className="flex items-center" style={{ marginTop: '2px' }}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: autoStart ? themeColors.primary : themeColors.secondary }}
          >
            <polyline points="5 6 11 12 5 18" />
            <polyline points="11 6 17 12 11 18" />
          </svg>
        </div>

        {/* Auto-start toggle */}
        <button
          onClick={() => setAutoStart(!autoStart)}
          className="px-3 py-1 text-sm font-medium transition-all duration-200 hover:opacity-80"
          style={{
            color: autoStart ? themeColors.primary : themeColors.secondary,
          }}
        >
          autostart
        </button>
      </div>

      {/* Divider */}
      <div
        className="w-px h-5"
        style={{ backgroundColor: `${themeColors.secondary}40` }}
      />

      {/* Timer duration section */}
      <div className="flex items-center gap-3">
        {/* Timer icon */}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ color: themeColors.secondary }}
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>

        {/* Preset duration buttons */}
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => onDurationChange(preset.work, preset.break)}
            className="px-3 py-1 text-sm font-medium transition-all duration-200 hover:opacity-80"
            style={{
              color: isPresetActive(preset) ? themeColors.primary : themeColors.secondary,
            }}
          >
            {preset.label}
          </button>
        ))}

        {/* Custom duration button (icon only) */}
        <button
          onClick={onCustomClick}
          className="p-1 transition-all duration-200 hover:opacity-80"
          style={{
            color: isCustomActive ? themeColors.primary : themeColors.secondary,
            marginTop: '2px',
          }}
          title="Custom duration"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </button>
      </div>

      {/* Divider */}
      <div
        className="w-px h-5"
        style={{ backgroundColor: `${themeColors.secondary}40` }}
      />

      {/* Sound section */}
      <div className="flex items-center gap-3">
        {/* Sound icon (changes based on muted state) */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="transition-all duration-200 hover:opacity-80"
          style={{ color: isMuted ? themeColors.secondary : themeColors.primary }}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            // Muted icon
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            // Unmuted icon
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>

        {/* Volume slider - horizontal inline */}
        {!isMuted && (
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(parseInt(e.target.value))}
            className="w-24 h-1 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, ${themeColors.primary} 0%, ${themeColors.primary} ${volume}%, ${themeColors.secondary}40 ${volume}%, ${themeColors.secondary}40 100%)`,
            }}
          />
        )}
      </div>
    </div>
  )
}

export default SettingsBar
