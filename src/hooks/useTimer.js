import { useState, useEffect, useRef, useCallback } from 'react'
import { useStorage } from '../contexts'
import { generateId } from '../utils'

/**
 * @typedef {'work' | 'break'} TimerMode
 * @typedef {'idle' | 'running' | 'paused'} TimerState
 */

/**
 * Custom hook for Pomodoro timer logic
 *
 * @param {Object} options
 * @param {number} [options.workDuration=25] - Work session duration in minutes
 * @param {number} [options.breakDuration=5] - Break session duration in minutes
 * @param {boolean} [options.autoStartBreak=false] - Auto-start break after work
 * @param {boolean} [options.autoStartWork=false] - Auto-start work after break
 * @returns {Object} Timer state and controls
 */
export function useTimer({
  workDuration = 25,
  breakDuration = 5,
  autoStartBreak = false,
  autoStartWork = false,
} = {}) {
  const storage = useStorage()

  // Timer state
  const [mode, setMode] = useState(/** @type {TimerMode} */ ('work'))
  const [state, setState] = useState(/** @type {TimerState} */ ('idle'))
  const [timeLeft, setTimeLeft] = useState(workDuration * 60) // in seconds
  const [totalTime, setTotalTime] = useState(workDuration * 60) // in seconds

  // Session tracking
  const sessionStartRef = useRef(/** @type {number|null} */ (null))
  const sessionIdRef = useRef(/** @type {string|null} */ (null))
  const intervalRef = useRef(/** @type {NodeJS.Timeout|null} */ (null))

  // Calculate progress (0 to 1)
  const progress = totalTime > 0 ? (totalTime - timeLeft) / totalTime : 0

  /**
   * Start or resume the timer
   */
  const start = useCallback(() => {
    if (state === 'idle') {
      // Starting a new session
      sessionStartRef.current = Date.now()
      sessionIdRef.current = generateId()
    }
    setState('running')
  }, [state])

  /**
   * Pause the timer
   */
  const pause = useCallback(() => {
    setState('paused')
  }, [])

  /**
   * Toggle between running and paused
   */
  const toggle = useCallback(() => {
    if (state === 'running') {
      pause()
    } else {
      start()
    }
  }, [state, start, pause])

  /**
   * Reset the timer to initial state
   */
  const reset = useCallback(() => {
    setState('idle')
    setTimeLeft(mode === 'work' ? workDuration * 60 : breakDuration * 60)
    sessionStartRef.current = null
    sessionIdRef.current = null
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [mode, workDuration, breakDuration])

  /**
   * Skip to next mode (work -> break or break -> work)
   */
  const skip = useCallback(async () => {
    // Save incomplete session if there was one
    if (sessionStartRef.current && sessionIdRef.current) {
      const session = {
        id: sessionIdRef.current,
        startTime: sessionStartRef.current,
        endTime: Date.now(),
        duration: Date.now() - sessionStartRef.current,
        type: mode,
        completed: false,
        createdAt: sessionStartRef.current,
      }

      try {
        await storage.saveSession(session)
      } catch (error) {
        console.error('Failed to save skipped session:', error)
      }
    }

    // Switch mode
    const nextMode = mode === 'work' ? 'break' : 'work'
    const nextDuration =
      nextMode === 'work' ? workDuration * 60 : breakDuration * 60

    setMode(nextMode)
    setTimeLeft(nextDuration)
    setTotalTime(nextDuration)
    setState('idle')
    sessionStartRef.current = null
    sessionIdRef.current = null
  }, [mode, workDuration, breakDuration, storage])

  /**
   * Complete the current session and save to storage
   */
  const completeSession = useCallback(async () => {
    if (!sessionStartRef.current || !sessionIdRef.current) return

    const session = {
      id: sessionIdRef.current,
      startTime: sessionStartRef.current,
      endTime: Date.now(),
      duration: totalTime * 1000, // Convert to milliseconds
      type: mode,
      completed: true,
      createdAt: sessionStartRef.current,
    }

    try {
      await storage.saveSession(session)
    } catch (error) {
      console.error('Failed to save completed session:', error)
    }

    // Switch to next mode
    const nextMode = mode === 'work' ? 'break' : 'work'
    const nextDuration =
      nextMode === 'work' ? workDuration * 60 : breakDuration * 60
    const shouldAutoStart =
      (nextMode === 'break' && autoStartBreak) ||
      (nextMode === 'work' && autoStartWork)

    setMode(nextMode)
    setTimeLeft(nextDuration)
    setTotalTime(nextDuration)
    sessionStartRef.current = null
    sessionIdRef.current = null

    if (shouldAutoStart) {
      // Delay slightly to let the mode change render
      setTimeout(() => {
        sessionStartRef.current = Date.now()
        sessionIdRef.current = generateId()
        setState('running')
      }, 100)
    } else {
      setState('idle')
    }
  }, [
    mode,
    totalTime,
    workDuration,
    breakDuration,
    autoStartBreak,
    autoStartWork,
    storage,
  ])

  // Timer countdown effect
  useEffect(() => {
    if (state === 'running') {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Timer completed
            completeSession()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [state, completeSession])

  // Update total time when mode or durations change (while idle)
  useEffect(() => {
    if (state === 'idle') {
      const duration = mode === 'work' ? workDuration * 60 : breakDuration * 60
      setTimeLeft(duration)
      setTotalTime(duration)
    }
  }, [mode, workDuration, breakDuration, state])

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return {
    // State
    mode,
    state,
    timeLeft,
    totalTime,
    progress,
    formattedTime: formatTime(timeLeft),

    // Controls
    start,
    pause,
    toggle,
    reset,
    skip,
  }
}

export default useTimer
