import { useEffect, useRef } from "react"
import * as THREE from "three"

/**
 * Lightweight three.js starfield with electric-blue particles.
 * Built with vanilla three (no @react-three/fiber) to stay tiny.
 * Responds to mouse movement with subtle parallax rotation.
 */
export function ParticleField({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // Respect reduced-motion users — render a single static frame.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x04060d, 0.045)

    const camera = new THREE.PerspectiveCamera(
      72,
      mount.clientWidth / mount.clientHeight,
      0.1,
      120
    )
    camera.position.set(0, 0, 18)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Particles — fewer on mobile for perf
    const isMobile = window.innerWidth < 768
    const count = isMobile ? 600 : 1600

    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const r = 14 + Math.random() * 22
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(Math.random() * 2 - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.55
      positions[i * 3 + 2] = r * Math.cos(phi)
      sizes[i] = Math.random() * 0.08 + 0.02
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3))

    // Build a circular glow sprite for soft particle look
    const sprite = (() => {
      const size = 64
      const canvas = document.createElement("canvas")
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext("2d")!
      const grad = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2
      )
      grad.addColorStop(0, "rgba(120, 200, 255, 1)")
      grad.addColorStop(0.3, "rgba(63, 169, 245, 0.6)")
      grad.addColorStop(1, "rgba(63, 169, 245, 0)")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, size, size)
      const tex = new THREE.CanvasTexture(canvas)
      tex.needsUpdate = true
      return tex
    })()

    const mat = new THREE.PointsMaterial({
      size: 0.18,
      map: sprite,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xffffff,
      opacity: 0.95,
    })

    const points = new THREE.Points(geo, mat)
    scene.add(points)

    // Mouse parallax
    let targetX = 0
    let targetY = 0
    let rotX = 0
    let rotY = 0
    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.6
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.4
    }
    window.addEventListener("mousemove", onMouseMove, { passive: true })

    // Resize handler
    const onResize = () => {
      if (!mount) return
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener("resize", onResize)

    // Animation loop
    let raf = 0
    const animate = (t: number) => {
      // Subtle ease toward target rotation
      rotX += (targetY - rotX) * 0.04
      rotY += (targetX - rotY) * 0.04

      points.rotation.x = rotX * 0.6 + Math.sin(t * 0.00007) * 0.04
      points.rotation.y = rotY * 0.6 + t * 0.00006

      renderer.render(scene, camera)
      if (!reduceMotion) {
        raf = requestAnimationFrame(animate)
      }
    }
    raf = requestAnimationFrame(animate)

    // Cleanup
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("resize", onResize)
      geo.dispose()
      mat.dispose()
      sprite.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute inset-0 ${className}`}
    />
  )
}
