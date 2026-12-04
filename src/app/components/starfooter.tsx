"use client"

import { memo, useCallback, useEffect, useRef } from "react"

// Turuncu + siyah tema paleti
const STAR_COLORS = ["#FD7A1C", "#FF9A4D", "#FFB877", "#FFD9B3", "#FFFFFF"] as const

const starDensity = 0.00006
const twinkleProbability = 0.7
const minTwinkleSpeed = 2
const maxTwinkleSpeed = 4
const pixelSize = 4
const starRegenerationInterval = 5000
const percentToRegenerate = 0.15
const shootingStarPixelSize = 2
const targetFps = 16

type BackgroundStar = {
  x: number; y: number; color: string; baseOpacity: number; currentOpacity: number
  twinkle: boolean; twinkleSpeed: number; twinkleDirection: number; twinkleTimer: number
}
type TrailPoint = { x: number; y: number; opacity: number }
type ShootingStar = {
  id: number; x: number; y: number; angle: number; speed: number; distance: number; trail: TrailPoint[]
}

/**
 * Ebeveyn elemanına ölçeklenen (tüm ekrana değil) piksel-art yıldız alanı.
 * Mutable ref + FPS sınırlı döngü ile düşük CPU/RAM tüketir.
 */
export const PixelStars = memo(function PixelStars() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const sizeRef = useRef({ w: 0, h: 0 })
  const backgroundStarsRef = useRef<BackgroundStar[]>([])
  const shootingStarsRef = useRef<ShootingStar[]>([])
  const animationEnabledRef = useRef(false)
  const lastRenderTimeRef = useRef<number>(0)
  const frameInterval = 1000 / targetFps

  const createNewShootingStar = useCallback((): ShootingStar => {
    const { w } = sizeRef.current
    return {
      id: Date.now(),
      x: Math.random() * w,
      y: 0,
      angle: 45 + Math.random() * 90,
      speed: Math.random() * 5 + 8,
      distance: 0,
      trail: [],
    }
  }, [])

  const initBackgroundStars = useCallback((): void => {
    const canvas = canvasRef.current
    if (!canvas) return
    backgroundStarsRef.current = []
    const numStars = Math.floor(canvas.width * canvas.height * starDensity)
    for (let i = 0; i < numStars; i++) {
      const baseOpacity = Math.random() * 0.5 + 0.5
      backgroundStarsRef.current.push({
        x: Math.floor(Math.random() * (canvas.width / pixelSize)) * pixelSize,
        y: Math.floor(Math.random() * (canvas.height / pixelSize)) * pixelSize,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]!,
        baseOpacity,
        currentOpacity: baseOpacity,
        twinkle: Math.random() < twinkleProbability,
        twinkleSpeed: minTwinkleSpeed + Math.random() * (maxTwinkleSpeed - minTwinkleSpeed),
        twinkleDirection: -1,
        twinkleTimer: 0,
      })
    }
  }, [])

  const regenerateBackgroundStars = useCallback((): void => {
    const canvas = canvasRef.current
    if (!canvas || backgroundStarsRef.current.length === 0) return
    const numToRegenerate = Math.max(1, Math.floor(backgroundStarsRef.current.length * percentToRegenerate))
    for (let i = 0; i < numToRegenerate; i++) {
      const idx = Math.floor(Math.random() * backgroundStarsRef.current.length)
      const baseOpacity = Math.random() * 0.5 + 0.5
      backgroundStarsRef.current[idx] = {
        x: Math.floor(Math.random() * (canvas.width / pixelSize)) * pixelSize,
        y: Math.floor(Math.random() * (canvas.height / pixelSize)) * pixelSize,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]!,
        baseOpacity,
        currentOpacity: baseOpacity,
        twinkle: Math.random() < twinkleProbability,
        twinkleSpeed: minTwinkleSpeed + Math.random() * (maxTwinkleSpeed - minTwinkleSpeed),
        twinkleDirection: -1,
        twinkleTimer: 0,
      }
    }
  }, [])

  const drawStaticCanvas = useCallback((): void => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    backgroundStarsRef.current.forEach((star) => {
      ctx.fillStyle = star.color
      ctx.globalAlpha = star.currentOpacity
      ctx.fillRect(star.x, star.y, pixelSize, pixelSize)
    })
    ctx.globalAlpha = 1
  }, [])

  const animateCanvas = useCallback(
    (timestamp: number): void => {
      if (!animationEnabledRef.current) {
        animationFrameRef.current = null
        return
      }
      if (timestamp - lastRenderTimeRef.current < frameInterval) {
        animationFrameRef.current = requestAnimationFrame(animateCanvas)
        return
      }
      lastRenderTimeRef.current = timestamp
      const canvas = canvasRef.current
      if (!canvas) { animationFrameRef.current = requestAnimationFrame(animateCanvas); return }
      const ctx = canvas.getContext("2d")
      if (!ctx) { animationFrameRef.current = requestAnimationFrame(animateCanvas); return }
      const { w, h } = sizeRef.current

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      backgroundStarsRef.current.forEach((star) => {
        ctx.fillStyle = star.color
        ctx.globalAlpha = star.currentOpacity
        ctx.fillRect(star.x, star.y, pixelSize, pixelSize)
        if (star.twinkle) {
          star.twinkleTimer += 1 / targetFps
          if (star.twinkleTimer >= star.twinkleSpeed) {
            star.twinkleTimer = 0
            star.twinkleDirection *= -1
          }
          const progress = star.twinkleTimer / star.twinkleSpeed
          if (progress < 0.5) star.currentOpacity = star.twinkleDirection < 0 ? star.baseOpacity : star.baseOpacity * 0.3
          else star.currentOpacity = star.twinkleDirection < 0 ? star.baseOpacity * 0.3 : star.baseOpacity
        }
      })

      if (shootingStarsRef.current.length) {
        shootingStarsRef.current = shootingStarsRef.current
          .map((star) => {
            const newX = star.x + star.speed * Math.cos((star.angle * Math.PI) / 180)
            const newY = star.y + star.speed * Math.sin((star.angle * Math.PI) / 180)
            const newDistance = star.distance + star.speed
            const newTrail = [...star.trail]
            if (newDistance % 8 < star.speed) newTrail.push({ x: star.x, y: star.y, opacity: 1.0 })
            const updatedTrail = newTrail.map((p) => ({ ...p, opacity: p.opacity - 0.1 })).filter((p) => p.opacity > 0)
            return { ...star, x: newX, y: newY, distance: newDistance, trail: updatedTrail }
          })
          .filter((s) => s.x >= -30 && s.x <= w + 30 && s.y >= -30 && s.y <= h + 30)

        shootingStarsRef.current.forEach((star) => {
          star.trail.forEach((point) => {
            ctx.fillStyle = `rgba(253, 122, 28, ${point.opacity})`
            ctx.fillRect(point.x, point.y, shootingStarPixelSize, shootingStarPixelSize)
          })
          ctx.fillStyle = "#FFD9B3"
          ctx.globalAlpha = 1.0
          for (let y = 0; y < 2; y++) {
            for (let x = 0; x < 4; x++) {
              if ((x === 0 && y === 1) || (x === 3 && y === 0)) continue
              ctx.fillRect(star.x + x * shootingStarPixelSize, star.y + y * shootingStarPixelSize, shootingStarPixelSize, shootingStarPixelSize)
            }
          }
        })
      }
      animationFrameRef.current = requestAnimationFrame(animateCanvas)
    },
    [frameInterval],
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const parent = canvas.parentElement
    if (!parent) return
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    let shootingTimeout: ReturnType<typeof setTimeout> | null = null
    let regenerationInterval: ReturnType<typeof setInterval> | null = null
    let isIntersecting = false

    const applySize = () => {
      const rect = parent.getBoundingClientRect()
      const w = Math.max(1, Math.floor(rect.width))
      const h = Math.max(1, Math.floor(rect.height))
      sizeRef.current = { w, h }
      canvas.width = w
      canvas.height = h
      initBackgroundStars()
      drawStaticCanvas()
    }

    const queueShootingStar = (): void => {
      if (!animationEnabledRef.current) return
      shootingStarsRef.current = [...shootingStarsRef.current, createNewShootingStar()]
      shootingTimeout = setTimeout(queueShootingStar, Math.random() * 4000 + 2000)
    }

    const stopMotion = (): void => {
      animationEnabledRef.current = false
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
      if (shootingTimeout !== null) {
        clearTimeout(shootingTimeout)
        shootingTimeout = null
      }
      if (regenerationInterval !== null) {
        clearInterval(regenerationInterval)
        regenerationInterval = null
      }
      shootingStarsRef.current = []
      drawStaticCanvas()
    }

    const startMotion = (): void => {
      if (animationEnabledRef.current) return
      animationEnabledRef.current = true
      lastRenderTimeRef.current = 0
      animationFrameRef.current = requestAnimationFrame(animateCanvas)
      queueShootingStar()
      regenerationInterval = setInterval(regenerateBackgroundStars, starRegenerationInterval)
    }

    const syncMotionState = (): void => {
      const shouldAnimate =
        document.visibilityState === "visible" && !motionQuery.matches && isIntersecting
      if (shouldAnimate) startMotion()
      else stopMotion()
    }

    applySize()
    const ro = new ResizeObserver(applySize)
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = Boolean(entry?.isIntersecting)
        syncMotionState()
      },
      { rootMargin: "180px 0px" },
    )
    ro.observe(parent)
    intersectionObserver.observe(parent)
    document.addEventListener("visibilitychange", syncMotionState)
    motionQuery.addEventListener("change", syncMotionState)
    syncMotionState()

    return () => {
      animationEnabledRef.current = false
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current)
      if (regenerationInterval !== null) clearInterval(regenerationInterval)
      if (shootingTimeout !== null) clearTimeout(shootingTimeout)
      animationFrameRef.current = null
      document.removeEventListener("visibilitychange", syncMotionState)
      motionQuery.removeEventListener("change", syncMotionState)
      intersectionObserver.disconnect()
      ro.disconnect()
    }
  }, [animateCanvas, createNewShootingStar, drawStaticCanvas, initBackgroundStars, regenerateBackgroundStars])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
})

export default PixelStars
