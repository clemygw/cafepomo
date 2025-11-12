import BaseTimerShape from './BaseTimerShape'
import { useTheme } from '../../contexts'

/**
 * CoffeeCupShape - SVG-based coffee cup timer shape
 * Cup fills from bottom to top like liquid
 */
function CoffeeCupShape({ fillPercentage, mode, state, formattedTime, isUIVisible }) {
  const { themeColors } = useTheme()

  // Calculate the Y position for the clipping rectangle
  const clipY = 320 * (1 - fillPercentage / 100)
  const clipHeight = 320 * (fillPercentage / 100)

  // Coffee cup body path (trapezoid with rounded bottom)
  // Starts wider at top, narrows toward bottom
  const cupBodyPath = `
    M 80 60
    L 240 60
    L 230 280
    Q 230 290 220 290
    L 100 290
    Q 90 290 90 280
    Z
  `

  // Coffee cup handle (curved on right side)
  const handlePath = `
    M 240 100
    Q 270 100 275 130
    Q 280 160 275 190
    Q 270 220 240 220
  `

  // Steam wisps (optional decorative element)
  const steamPath1 = `
    M 120 40
    Q 115 25 120 10
  `
  const steamPath2 = `
    M 160 35
    Q 155 20 160 5
  `
  const steamPath3 = `
    M 200 40
    Q 195 25 200 10
  `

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
          <clipPath id="cup-fill-clip">
            <rect
              x="0"
              y={clipY}
              width="320"
              height={clipHeight}
            />
          </clipPath>
        </defs>

        {/* Steam wisps (decorative, always visible) */}
        <path
          d={steamPath1}
          fill="none"
          stroke={themeColors.secondary}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.3"
        />
        <path
          d={steamPath2}
          fill="none"
          stroke={themeColors.secondary}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.3"
        />
        <path
          d={steamPath3}
          fill="none"
          stroke={themeColors.secondary}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.3"
        />

        {/* Cup handle (outline only, not filled) */}
        <path
          d={handlePath}
          fill="none"
          stroke={themeColors.secondary}
          strokeWidth="4"
          opacity="0.4"
        />

        {/* Background cup outline */}
        <path
          d={cupBodyPath}
          fill="none"
          stroke={themeColors.secondary}
          strokeWidth="3"
          opacity="0.2"
        />

        {/* Filled cup (liquid) */}
        <path
          d={cupBodyPath}
          fill={themeColors.primary}
          opacity="0.9"
          clipPath="url(#cup-fill-clip)"
          style={{
            transition: 'all 1000ms linear',
          }}
        />

        {/* Cup outline (on top for crisp edges) */}
        <path
          d={cupBodyPath}
          fill="none"
          stroke={themeColors.secondary}
          strokeWidth="3"
          opacity="0.6"
        />
      </svg>
    </BaseTimerShape>
  )
}

export default CoffeeCupShape
