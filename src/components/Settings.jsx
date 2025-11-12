import { useState } from 'react'
import { useTheme, useShape } from '../contexts'

/**
 * Settings Component - App settings including theme and shape selection
 */
function Settings() {
  const { currentThemeId, themes, setTheme, themeColors } = useTheme()
  const { currentShapeId, shapes, setShape } = useShape()
  const [hoveredTheme, setHoveredTheme] = useState(null)
  const [hoveredShape, setHoveredShape] = useState(null)

  const themesArray = Object.values(themes)
  const shapesArray = Object.values(shapes)

  const handleThemeSelect = (themeId) => {
    setTheme(themeId)
  }

  const handleShapeSelect = (shapeId) => {
    setShape(shapeId)
  }

  return (
    <div
      className="min-h-screen px-8 py-12 scrollable-content"
      style={{ backgroundColor: themeColors.bg }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-3xl font-bold mb-2" style={{ color: themeColors.text }}>
            settings
          </h1>
          <p className="text-sm" style={{ color: themeColors.secondary }}>
            Customize your Pomotype experience
          </p>
        </div>

        {/* Theme Selection */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-6" style={{ color: themeColors.primary }}>
            theme
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {themesArray.map((theme) => {
              const isSelected = currentThemeId === theme.id
              const isHovered = hoveredTheme === theme.id

              return (
                <button
                  key={theme.id}
                  onClick={() => handleThemeSelect(theme.id)}
                  onMouseEnter={() => setHoveredTheme(theme.id)}
                  onMouseLeave={() => setHoveredTheme(null)}
                  className="relative px-4 py-3 rounded-lg transition-all duration-200"
                  style={{
                    backgroundColor: theme.colors[1],
                    border: `2px solid ${isSelected ? theme.colors[0] : 'transparent'}`,
                    cursor: 'pointer',
                    minHeight: '52px',
                  }}
                >
                  {/* Theme Name - always centered */}
                  <div
                    className="text-base font-medium text-center"
                    style={{
                      color: theme.colors[0],
                    }}
                  >
                    {theme.name}
                  </div>

                  {/* Color Preview circles - absolute positioned on right side */}
                  <div
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 flex gap-1.5 transition-all duration-300"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      pointerEvents: isHovered ? 'auto' : 'none',
                    }}
                  >
                    {theme.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-5 h-5 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor: color,
                          border: '1px solid rgba(0,0,0,0.2)',
                          transform: isHovered ? 'scale(1)' : 'scale(0.8)',
                        }}
                        title={color}
                      />
                    ))}
                  </div>

                  {/* Selected indicator - checkmark on right when not hovering */}
                  <div
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 transition-all duration-300"
                    style={{
                      color: theme.colors[0],
                      opacity: isSelected && !isHovered ? 1 : 0,
                      pointerEvents: isSelected && !isHovered ? 'auto' : 'none',
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Timer Shape Selection */}
        <div className="mt-16 pt-8" style={{ borderTop: `1px solid #232323` }}>
          <h2 className="text-xl font-bold mb-6" style={{ color: themeColors.primary }}>
            timer shape
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {shapesArray.map((shape) => {
              const isSelected = currentShapeId === shape.id
              const isHovered = hoveredShape === shape.id

              return (
                <button
                  key={shape.id}
                  onClick={() => handleShapeSelect(shape.id)}
                  onMouseEnter={() => setHoveredShape(shape.id)}
                  onMouseLeave={() => setHoveredShape(null)}
                  className="relative px-4 py-4 rounded-lg transition-all duration-200 flex flex-col items-center"
                  style={{
                    backgroundColor: '#232323',
                    border: `2px solid ${isSelected ? themeColors.primary : 'transparent'}`,
                    cursor: 'pointer',
                    minHeight: '100px',
                  }}
                >
                  {/* Shape preview icon */}
                  <div className="mb-3">
                    {shape.id === 'circle' && (
                      <svg width="48" height="48" viewBox="0 0 48 48">
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          fill="none"
                          stroke={isSelected ? themeColors.primary : themeColors.secondary}
                          strokeWidth="2"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          fill={isSelected ? themeColors.primary : themeColors.secondary}
                          opacity="0.3"
                        />
                      </svg>
                    )}
                    {shape.id === 'coffee-cup' && (
                      <svg width="48" height="48" viewBox="0 0 48 48">
                        <path
                          d="M 12 9 L 36 9 L 34 43 Q 34 45 32 45 L 16 45 Q 14 45 14 43 Z"
                          fill="none"
                          stroke={isSelected ? themeColors.primary : themeColors.secondary}
                          strokeWidth="2"
                        />
                        <path
                          d="M 12 9 L 36 9 L 34 43 Q 34 45 32 45 L 16 45 Q 14 45 14 43 Z"
                          fill={isSelected ? themeColors.primary : themeColors.secondary}
                          opacity="0.3"
                        />
                        <path
                          d="M 36 15 Q 40 15 41 20 Q 42 24 41 28 Q 40 33 36 33"
                          fill="none"
                          stroke={isSelected ? themeColors.primary : themeColors.secondary}
                          strokeWidth="2"
                        />
                      </svg>
                    )}
                  </div>

                  {/* Shape Name */}
                  <div
                    className="text-base font-medium text-center"
                    style={{
                      color: isSelected ? themeColors.primary : themeColors.text,
                    }}
                  >
                    {shape.name}
                  </div>

                  {/* Shape Description */}
                  <div
                    className="text-xs text-center mt-1"
                    style={{
                      color: themeColors.secondary,
                      opacity: isHovered ? 1 : 0,
                      transition: 'opacity 200ms',
                    }}
                  >
                    {shape.description}
                  </div>

                  {/* Selected indicator */}
                  <div
                    className="absolute top-3 right-3 transition-all duration-300"
                    style={{
                      color: themeColors.primary,
                      opacity: isSelected ? 1 : 0,
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Future Settings Sections */}
        <div className="mt-16 pt-8" style={{ borderTop: `1px solid #232323` }}>
          <h2 className="text-xl font-bold mb-6" style={{ color: themeColors.text }}>
            other settings
          </h2>
          <p className="text-sm" style={{ color: themeColors.secondary }}>
            More customization options coming soon...
          </p>
        </div>
      </div>
    </div>
  )
}

export default Settings
