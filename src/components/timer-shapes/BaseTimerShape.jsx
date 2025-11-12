import { useTheme } from '../../contexts'

/**
 * BaseTimerShape - Wrapper component for timer shapes
 * Handles common layout, colors, and timer display overlay
 *
 * @param {Object} props
 * @param {number} props.fillPercentage - Fill percentage (0-100)
 * @param {string} props.mode - 'work' or 'break'
 * @param {string} props.state - 'idle', 'running', or 'paused'
 * @param {string} props.formattedTime - Time display (MM:SS)
 * @param {boolean} props.isUIVisible - Whether UI elements are visible
 * @param {React.ReactNode} props.children - Shape SVG content
 */
function BaseTimerShape({
  fillPercentage,
  mode,
  state,
  formattedTime,
  isUIVisible,
  children,
}) {
  const { themeColors } = useTheme()

  return (
    <div className="relative" style={{ width: '320px', height: '320px' }}>
      {/* Shape SVG (passed as children) */}
      {children}

      {/* Timer Display Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        {/* Time display */}
        <div
          className="text-7xl font-mono font-light tracking-tight transition-all duration-300"
          style={{ color: themeColors.text }}
        >
          {formattedTime}
        </div>

        {/* State indicator */}
        <div
          className="text-sm uppercase tracking-widest mt-4 transition-all duration-300 font-medium"
          style={{
            color: themeColors.text,
            opacity: state === 'running' ? 0.7 : 0.9,
          }}
        >
          {state === 'idle' && 'Ready'}
          {state === 'running' && 'In Progress'}
          {state === 'paused' && 'Paused'}
        </div>
      </div>
    </div>
  )
}

export default BaseTimerShape
