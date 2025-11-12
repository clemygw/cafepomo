import { useEffect, useState } from 'react'
import useTimer from '../hooks/useTimer'
import { useTheme, useShape } from '../contexts'
import { CircleShape, CoffeeCupShape } from './timer-shapes'

/**
 * Timer Component with animated fill visual
 * - Work mode: Shape empties from full to empty
 * - Break mode: Shape fills from empty to full
 */
function Timer({ workDuration = 25, breakDuration = 5, onTimerStateChange }) {
  const { themeColors } = useTheme()
  const { currentShapeId } = useShape()
  const timer = useTimer({
    workDuration,
    breakDuration,
    autoStartBreak: false,
    autoStartWork: false,
  })

  const [showUI, setShowUI] = useState(true)
  const [mouseIdleTimeout, setMouseIdleTimeout] = useState(null)

  // Notify parent component when timer state changes
  useEffect(() => {
    if (onTimerStateChange) {
      onTimerStateChange(timer.state === 'running')
    }
  }, [timer.state, onTimerStateChange])

  // Mouse movement detection to show/hide UI
  useEffect(() => {
    const handleMouseMove = () => {
      setShowUI(true)

      // Clear existing timeout
      if (mouseIdleTimeout) {
        clearTimeout(mouseIdleTimeout)
      }

      // Set new timeout to hide UI after 2 seconds of no movement
      if (timer.state === 'running') {
        const timeout = setTimeout(() => {
          setShowUI(false)
        }, 2000)
        setMouseIdleTimeout(timeout)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (mouseIdleTimeout) {
        clearTimeout(mouseIdleTimeout)
      }
    }
  }, [timer.state, mouseIdleTimeout])

  // Show UI when timer is not running
  useEffect(() => {
    if (timer.state !== 'running') {
      setShowUI(true)
      if (mouseIdleTimeout) {
        clearTimeout(mouseIdleTimeout)
      }
    }
  }, [timer.state, mouseIdleTimeout])

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Prevent actions if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault()
          timer.toggle()
          break
        case 'Escape':
          e.preventDefault()
          timer.reset()
          break
        case 'ArrowRight':
          e.preventDefault()
          timer.skip()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [timer])

  // Calculate fill percentage
  // Work mode: starts at 100% and decreases to 0%
  // Break mode: starts at 0% and increases to 100%
  const fillPercentage =
    timer.mode === 'work' ? (1 - timer.progress) * 100 : timer.progress * 100

  // Use theme colors for both work and break modes
  const currentColors = {
    bg: themeColors.bg,
    fill: themeColors.primary,
    text: themeColors.text,
    dim: themeColors.secondary,
  }

  // Determine if UI should be visible
  const isUIVisible = timer.state !== 'running' || showUI

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen"
      style={{ backgroundColor: currentColors.bg }}
    >
      {/* Mode indicator */}
      <div
        className="text-sm uppercase tracking-widest mb-8 transition-opacity duration-500"
        style={{
          color: currentColors.dim,
          opacity: isUIVisible ? 1 : 0,
          pointerEvents: isUIVisible ? 'auto' : 'none',
        }}
      >
        {timer.mode === 'work' ? 'Focus' : 'Break'}
      </div>

      {/* Main timer shape */}
      <div className="relative mb-12 flex justify-center">
        {currentShapeId === 'circle' && (
          <CircleShape
            fillPercentage={fillPercentage}
            mode={timer.mode}
            state={timer.state}
            formattedTime={timer.formattedTime}
            isUIVisible={isUIVisible}
          />
        )}
        {currentShapeId === 'coffee-cup' && (
          <CoffeeCupShape
            fillPercentage={fillPercentage}
            mode={timer.mode}
            state={timer.state}
            formattedTime={timer.formattedTime}
            isUIVisible={isUIVisible}
          />
        )}
      </div>

      {/* Controls */}
      <div
        className="flex gap-3 mb-12 transition-opacity duration-500"
        style={{
          opacity: isUIVisible ? 1 : 0,
          pointerEvents: isUIVisible ? 'auto' : 'none',
        }}
      >
        <button
          onClick={timer.toggle}
          className="px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105"
          style={{
            backgroundColor: currentColors.fill,
            color: currentColors.bg,
          }}
        >
          {timer.state === 'running' ? 'Pause' : 'Start'}
        </button>

        {timer.state !== 'idle' && (
          <button
            onClick={timer.reset}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105"
            style={{
              backgroundColor: 'transparent',
              color: currentColors.dim,
              border: `1px solid ${currentColors.dim}`,
            }}
          >
            Reset
          </button>
        )}

        <button
          onClick={timer.skip}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105 flex items-center gap-2"
          style={{
            backgroundColor: 'transparent',
            color: currentColors.dim,
            border: `1px solid ${currentColors.dim}`,
          }}
        >
          <span>Skip</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="5 12 19 12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>

      {/* Keyboard hints */}
      <div
        className="flex gap-6 text-xs transition-opacity duration-500"
        style={{
          color: currentColors.dim,
          opacity: isUIVisible ? (timer.state === 'idle' ? 0.8 : 0.3) : 0,
          pointerEvents: isUIVisible ? 'auto' : 'none',
        }}
      >
        <span className="flex items-center gap-2">
          <kbd className="px-2 py-1 rounded" style={{ border: '1px solid' }}>
            Space
          </kbd>
          Start/Pause
        </span>
        <span className="flex items-center gap-2">
          <kbd className="px-2 py-1 rounded" style={{ border: '1px solid' }}>
            Esc
          </kbd>
          Reset
        </span>
        <span className="flex items-center gap-2">
          <kbd className="px-2 py-1 rounded flex items-center" style={{ border: '1px solid' }}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="5 12 19 12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </kbd>
          Skip
        </span>
      </div>
    </div>
  )
}

export default Timer
