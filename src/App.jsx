import { useState, useEffect } from 'react'
import Timer from './components/Timer'
import Navbar from './components/Navbar'
import SettingsBar from './components/SettingsBar'
import CustomDurationModal from './components/CustomDurationModal'
import About from './components/About'
import Settings from './components/Settings'
import { useTheme } from './contexts'

function App() {
  const { themeColors } = useTheme()
  const [currentPage, setCurrentPage] = useState('timer')
  const [duration, setDuration] = useState({ work: 25, break: 5 })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showUI, setShowUI] = useState(true)
  const [mouseIdleTimeout, setMouseIdleTimeout] = useState(null)
  const [isTimerRunning, setIsTimerRunning] = useState(false)

  // Mouse movement detection for navbar visibility
  useEffect(() => {
    const handleMouseMove = () => {
      setShowUI(true)

      // Clear existing timeout
      if (mouseIdleTimeout) {
        clearTimeout(mouseIdleTimeout)
      }

      // Only set timeout to hide UI if timer is running
      if (isTimerRunning) {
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
  }, [mouseIdleTimeout, isTimerRunning])

  const handleDurationChange = (work, breakTime) => {
    setDuration({ work, break: breakTime })
  }

  const handleNavigate = (page) => {
    setCurrentPage(page)
  }

  return (
    <div style={{ backgroundColor: themeColors.bg, minHeight: '100vh' }}>
      {/* Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        showUI={showUI}
      />

      {/* Main content */}
      <div className="pt-20">
        {currentPage === 'timer' && (
          <div className="relative">
            {/* Settings bar floating above timer */}
            <div
              className="absolute top-16 left-1/2 transform -translate-x-1/2 z-10 transition-opacity duration-500"
              style={{
                opacity: showUI ? 1 : 0,
                pointerEvents: showUI ? 'auto' : 'none',
              }}
            >
              <SettingsBar
                selectedDuration={duration}
                onDurationChange={handleDurationChange}
                onCustomClick={() => setIsModalOpen(true)}
              />
            </div>

            {/* Timer component */}
            <Timer
              workDuration={duration.work}
              breakDuration={duration.break}
              onTimerStateChange={setIsTimerRunning}
            />
          </div>
        )}

        {currentPage === 'about' && <About />}

        {currentPage === 'settings' && <Settings />}

        {currentPage === 'stats' && (
          <div
            className="flex items-center justify-center min-h-[calc(100vh-5rem)]"
            style={{ color: themeColors.text }}
          >
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">Stats</h1>
              <p className="text-lg" style={{ color: themeColors.secondary }}>
                Detailed stats dashboard coming soon...
              </p>
            </div>
          </div>
        )}

        {currentPage === 'profile' && (
          <div
            className="flex items-center justify-center min-h-[calc(100vh-5rem)]"
            style={{ color: themeColors.text }}
          >
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">Profile</h1>
              <p className="text-lg" style={{ color: themeColors.secondary }}>
                Profile page coming soon...
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Custom duration modal */}
      <CustomDurationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleDurationChange}
        currentDuration={duration}
      />
    </div>
  )
}

export default App
