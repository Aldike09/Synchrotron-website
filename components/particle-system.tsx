'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  radius: number
  speed: number
  angle: number
  opacity: number
  orbitRadius: number
  orbitSpeed: number
  orbitAngle: number
  trail: { x: number; y: number; opacity: number }[]
}

export function ParticleSystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const centerXRef = useRef(0)
  const centerYRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      centerXRef.current = canvas.width / 2
      centerYRef.current = canvas.height / 3
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Создаем частицы-электроны
    const particleCount = 30
    particlesRef.current = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 1,
      speed: Math.random() * 0.5 + 0.2,
      angle: (Math.PI * 2 * i) / particleCount,
      opacity: Math.random() * 0.5 + 0.3,
      orbitRadius: Math.random() * 200 + 150,
      orbitSpeed: Math.random() * 0.01 + 0.005,
      orbitAngle: (Math.PI * 2 * i) / particleCount,
      trail: [],
    }))

    let animationFrameId: number

    const animate = () => {
      ctx.fillStyle = 'rgba(210, 240, 255, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((particle, index) => {
        // Обновляем позицию по орбите
        particle.orbitAngle += particle.orbitSpeed
        particle.x = centerXRef.current + Math.cos(particle.orbitAngle) * particle.orbitRadius
        particle.y = centerYRef.current + Math.sin(particle.orbitAngle) * particle.orbitRadius

        // Добавляем след
        particle.trail.push({ x: particle.x, y: particle.y, opacity: particle.opacity })
        if (particle.trail.length > 20) {
          particle.trail.shift()
        }

        // Рисуем след
        particle.trail.forEach((point, i) => {
          const trailOpacity = (i / particle.trail.length) * point.opacity * 0.3
          ctx.beginPath()
          ctx.arc(point.x, point.y, particle.radius * 0.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(59, 130, 246, ${trailOpacity})`
          ctx.fill()
        })

        // Рисуем частицу
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.radius * 2
        )
        gradient.addColorStop(0, `rgba(147, 197, 253, ${particle.opacity})`)
        gradient.addColorStop(0.5, `rgba(59, 130, 246, ${particle.opacity * 0.8})`)
        gradient.addColorStop(1, `rgba(37, 99, 235, ${particle.opacity * 0.2})`)
        ctx.fillStyle = gradient
        ctx.fill()

        // Добавляем свечение
        ctx.shadowBlur = 10
        ctx.shadowColor = 'rgba(59, 130, 246, 0.5)'
        ctx.fill()
        ctx.shadowBlur = 0

        // Соединяем ближайшие частицы
        particlesRef.current.forEach((otherParticle, otherIndex) => {
          if (index !== otherIndex) {
            const dx = particle.x - otherParticle.x
            const dy = particle.y - otherParticle.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < 150) {
              ctx.beginPath()
              ctx.moveTo(particle.x, particle.y)
              ctx.lineTo(otherParticle.x, otherParticle.y)
              ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - distance / 150) * 0.15})`
              ctx.lineWidth = 0.5
              ctx.stroke()
            }
          }
        })
      })

      // Рисуем центральное кольцо (ускорительное кольцо)
      ctx.beginPath()
      ctx.arc(centerXRef.current, centerYRef.current, 180, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.1)'
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(centerXRef.current, centerYRef.current, 160, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.05)'
      ctx.lineWidth = 1
      ctx.stroke()

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}
