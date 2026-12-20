import { useEffect, useRef } from 'react'

// A sphere of words built with CSS 3D. It spins on its own and follows the mouse.
export default function SkillGlobe({ words, radius = 170 }) {
  const wrapRef = useRef(null)
  const itemsRef = useRef([])

  useEffect(() => {
    const n = words.length
    // Spread points evenly over a sphere (Fibonacci sphere)
    const points = words.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / n)
      const theta = Math.sqrt(n * Math.PI) * phi
      return {
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
      }
    })

    let ax = 0.003
    let ay = 0.004
    let targetX = ax
    let targetY = ay
    let frame
    let paused = false

    const onMove = (e) => {
      const rect = wrapRef.current.getBoundingClientRect()
      const dx = (e.clientX - rect.left) / rect.width - 0.5
      const dy = (e.clientY - rect.top) / rect.height - 0.5
      targetY = dx * 0.03
      targetX = -dy * 0.03
    }
    const onLeave = () => {
      targetX = 0.003
      targetY = 0.004
    }

    const wrap = wrapRef.current
    wrap.addEventListener('mousemove', onMove)
    wrap.addEventListener('mouseleave', onLeave)

    const onVisibility = () => {
      paused = document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (paused) return
      ax += (targetX - ax) * 0.05
      ay += (targetY - ay) * 0.05
      const cosX = Math.cos(ax)
      const sinX = Math.sin(ax)
      const cosY = Math.cos(ay)
      const sinY = Math.sin(ay)

      points.forEach((p, i) => {
        // rotate around X
        const y1 = p.y * cosX - p.z * sinX
        const z1 = p.y * sinX + p.z * cosX
        // rotate around Y
        const x2 = p.x * cosY + z1 * sinY
        const z2 = -p.x * sinY + z1 * cosY
        p.x = x2
        p.y = y1
        p.z = z2

        const el = itemsRef.current[i]
        if (!el) return
        const scale = (z2 + radius * 2) / (radius * 3)
        el.style.transform = `translate(-50%, -50%) translate3d(${x2}px, ${y1}px, 0) scale(${scale})`
        el.style.opacity = String(0.25 + 0.75 * ((z2 + radius) / (2 * radius)))
        el.style.zIndex = String(Math.round(z2 + radius))
      })
    }
    tick()

    return () => {
      cancelAnimationFrame(frame)
      wrap.removeEventListener('mousemove', onMove)
      wrap.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [words, radius])

  return (
    <div className="globe" ref={wrapRef} style={{ '--r': `${radius}px` }} aria-label="Rotating cloud of skills">
      <div className="globe-core" />
      {words.map((w, i) => (
        <span key={w} className="globe-word" ref={(el) => (itemsRef.current[i] = el)}>
          {w}
        </span>
      ))}
    </div>
  )
}
