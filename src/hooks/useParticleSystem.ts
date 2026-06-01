import { useRef, useEffect, type RefObject } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
}

const CONNECTION_DISTANCE = 150
const BASE_PARTICLE_COUNT = 80

function getParticleCount(width: number): number {
  if (width < 768) return Math.floor(BASE_PARTICLE_COUNT * 0.5)
  return BASE_PARTICLE_COUNT
}

function debounce<T extends (...args: unknown[]) => void>(fn: T, ms: number): T {
  let timer: ReturnType<typeof setTimeout>
  return ((...args: unknown[]) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }) as T
}

function createParticles(count: number, width: number, height: number): Particle[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: -(Math.random() * 0.3 + 0.1),
    radius: Math.random() * 2 + 1,
    opacity: Math.random() * 0.4 + 0.3,
  }))
}

export function useParticleSystem(): RefObject<HTMLCanvasElement | null> {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const rafRef = useRef(0)
  const particlesRef = useRef<Particle[]>([])
  const prefersReducedMotionRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = window.innerWidth
      const height = window.innerHeight
      canvas!.width = width * dpr
      canvas!.height = height * dpr
      canvas!.style.width = `${width}px`
      canvas!.style.height = `${height}px`
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      return { width, height }
    }

    let { width, height } = resizeCanvas()

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotionRef.current = reducedMotionQuery.matches

    particlesRef.current = createParticles(getParticleCount(width), width, height)

    function readColors() {
      const style = getComputedStyle(document.documentElement)
      const color = style.getPropertyValue('--particle-color').trim() || '0 255 255'
      const bg = style.getPropertyValue('--particle-bg').trim() || '10 10 10'
      return {
        particle: `rgb(${color})`,
        connection: `rgba(${color}, VAR)`,
        bg: `rgb(${bg})`,
      }
    }

    function drawConnections(ctx: CanvasRenderingContext2D, color: string) {
      const particles = particlesRef.current
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < CONNECTION_DISTANCE) {
            const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.15
            ctx.strokeStyle = color.replace('VAR', alpha.toFixed(3))
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
    }

    function animate() {
      if (!ctx) return
      if (document.hidden || prefersReducedMotionRef.current) {
        rafRef.current = requestAnimationFrame(animate)
        return
      }

      const colors = readColors()
      ctx.fillStyle = colors.bg
      ctx.fillRect(0, 0, width, height)

      for (const p of particlesRef.current) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
      }

      for (const p of particlesRef.current) {
        ctx.fillStyle = colors.particle
        ctx.globalAlpha = p.opacity
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      drawConnections(ctx, colors.connection)

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)

    const handleResize = debounce(() => {
      const dims = resizeCanvas()
      width = dims.width
      height = dims.height
      particlesRef.current = createParticles(getParticleCount(width), width, height)
    }, 150)

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches
    }

    window.addEventListener('resize', handleResize)
    reducedMotionQuery.addEventListener('change', handleMotionChange)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', handleResize)
      reducedMotionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return canvasRef
}
