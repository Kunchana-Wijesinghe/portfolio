import { useEffect, useRef } from 'react'

export default function Snowfall() {
  const canvasRef = useRef(null)

  useEffect(() => {
    // Respect reduced motion preference
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }
    } catch {
      // Fallback if matchMedia is unavailable
    }

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let flakes = []
    let animationFrameId = null
    let isRunning = false

    const isDecemberWindow = (date) => date.getMonth() === 11

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const makeFlakes = (count) => {
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 0.8 + Math.random() * 2.2,
        vx: -0.25 + Math.random() * 0.5,
        vy: 0.35 + Math.random() * 0.8,
        a: 0.16 + Math.random() * 0.36,
      }))
    }

    const step = () => {
      if (!isRunning) return
      if (!document.hidden) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i]
          f.x += f.vx
          f.y += f.vy

          if (f.y > canvas.height + 10) {
            f.y = -10
            f.x = Math.random() * canvas.width
          }
          if (f.x < -10) f.x = canvas.width + 10
          if (f.x > canvas.width + 10) f.x = -10

          ctx.beginPath()
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(226, 232, 240, ${f.a})`
          ctx.fill()
        }
      }
      animationFrameId = requestAnimationFrame(step)
    }

    const startSnow = () => {
      if (isRunning) return
      isRunning = true
      canvas.style.display = 'block'
      resizeCanvas()

      const area = canvas.width * canvas.height
      const count = Math.max(45, Math.min(130, Math.floor(area / 22000)))
      makeFlakes(count)
      step()
    }

    const stopSnow = () => {
      isRunning = false
      canvas.style.display = 'none'
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
        animationFrameId = null
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }

    const evaluateSnow = () => {
      if (isDecemberWindow(new Date())) {
        startSnow()
      } else {
        stopSnow()
      }
    }

    const handleResize = () => {
      if (!isRunning) return
      resizeCanvas()
    }

    evaluateSnow()
    window.addEventListener('resize', handleResize)
    const intervalId = setInterval(evaluateSnow, 60 * 60 * 1000)

    return () => {
      stopSnow()
      window.removeEventListener('resize', handleResize)
      clearInterval(intervalId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-20 opacity-85 hidden"
    />
  )
}
