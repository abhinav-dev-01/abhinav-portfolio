import { useState, useEffect } from 'react'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    let timer

    const updateProgress = () => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }

        // Generate dynamic increment based on current progress to feel more premium and natural
        let increment = 1
        let delay = 100

        if (prev < 35) {
          // Fast start
          increment = Math.floor(Math.random() * 2) + 2 // 2-3%
          delay = Math.floor(Math.random() * 30) + 60   // 60-90ms
        } else if (prev < 80) {
          // Steady loading phase
          increment = 1
          delay = Math.floor(Math.random() * 40) + 90   // 90-130ms
        } else if (prev < 96) {
          // Detailed crawling phase
          increment = 1
          delay = Math.floor(Math.random() * 40) + 80   // 80-120ms
        } else {
          // Final snap to 100%
          increment = 1
          delay = 120
        }

        const nextProgress = Math.min(prev + increment, 100)

        // Schedule next update with dynamic delay
        timer = setTimeout(updateProgress, delay)
        return nextProgress
      })
    }

    // Start loading sequence
    timer = setTimeout(updateProgress, 100)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (progress === 100) {
      // Show 100% briefly before starting fade-out transition
      const fadeTimer = setTimeout(() => {
        setIsFading(true)
      }, 400)

      // Unmount loader after fade transition completes (matches 0.8s transition in CSS)
      const completeTimer = setTimeout(() => {
        if (onComplete) onComplete()
      }, 1200)

      return () => {
        clearTimeout(fadeTimer)
        clearTimeout(completeTimer)
      }
    }
  }, [progress, onComplete])

  // Pad progress to always show 3 digits: e.g., "000%", "042%", "100%"
  const formattedProgress = String(progress).padStart(3, '0') + '%'

  return (
    <div className={`loader-bg ${isFading ? 'fade-out' : ''}`}>
      {/* Subtle grid pattern background */}
      <div className="loader-grid" />
      <div className="loader-radial" />

      {/* Main loading interface */}
      <div className="loader-content">
        {/* Orbital rotating rings container */}
        <div className="orbit-container">
          <div className="orbit-ring orbit-ring-1" />
          <div className="orbit-ring orbit-ring-2" />
          <div className="orbit-ring orbit-ring-3" />
          <div className="orbit-avatar">
            <img 
              src="/profile.jpg" 
              alt="Profile Avatar" 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>

        {/* User portfolio info */}
        <h2 className="loader-name">Abhinav</h2>
        <p className="loader-role">Full Stack Developer</p>

        {/* Progress bar and text */}
        <div className="progress-container">
          <div 
            className="progress-bar" 
            style={{ width: `${progress}%` }} 
          />
        </div>
        
        {/* Centered Monospace Percentage text */}
        <div className="percentage-text">
          {formattedProgress}
        </div>
      </div>
    </div>
  )
}
