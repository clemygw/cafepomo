import BaseTimerShape from './BaseTimerShape'
import { useTheme } from '../../contexts'

/**
 * CircleShape - SVG-based circular timer shape
 * Maintains the same appearance as the original CSS circle
 */
function CircleShape({ fillPercentage, mode, state, formattedTime, isUIVisible }) {
  const { themeColors } = useTheme()

  // Calculate the Y position for the clipping rectangle
  // fillPercentage of 0 = rect starts at y=320 (no fill)
  // fillPercentage of 100 = rect starts at y=0 (full fill)
  const clipY = 320 * (1 - fillPercentage / 100)
  const clipHeight = 320 * (fillPercentage / 100)

  return (
    <BaseTimerShape
      fillPercentage={fillPercentage}
      mode={mode}
      state={state}
      formattedTime={formattedTime}
      isUIVisible={isUIVisible}
    >
      <svg
        width="320"
        height="320"
        viewBox="0 0 320 320"
        style={{ display: 'block' }}
      >
        <defs>
          {/* Clip path for fill animation */}
          <clipPath id="circle-fill-clip">
            <rect
              x="0"
              y={clipY}
              width="320"
              height={clipHeight}
            />
          </clipPath>
        </defs>

        {/* Background circle (empty state) */}
        <circle
          cx="160"
          cy="160"
          r="159"
          fill="none"
          stroke={themeColors.secondary}
          strokeWidth="2"
          opacity="0.2"
        />

        {/* Filled circle (animated) */}
        <circle
          cx="160"
          cy="160"
          r="160"
          fill={themeColors.primary}
          opacity="0.9"
          clipPath="url(#circle-fill-clip)"
          style={{
            transition: 'all 1000ms linear',
          }}
        />
      </svg>
    </BaseTimerShape>
  )
}

export default CircleShape
