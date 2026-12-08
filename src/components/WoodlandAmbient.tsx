import { useEffect, useRef } from 'react'
import { BufferAttribute, BufferGeometry, Color, OrthographicCamera, Points, PointsMaterial, Scene, WebGLRenderer } from 'three'

const PARTICLE_COUNT = 48

// Render a low-cost transparent particle layer only while the hero is visible.
export default function WoodlandAmbient() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const hero = document.querySelector<HTMLElement>('#hero')
    if (!host || !hero) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const smallViewport = window.matchMedia('(max-width: 767px)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    const touchDevice = navigator.maxTouchPoints > 0
    if (reducedMotion.matches || smallViewport.matches || coarsePointer.matches || touchDevice) return

    let heroActive = false
    let frameId = 0
    let disposed = false
    const scene = new Scene()
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
    camera.position.z = 2

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;'
    host.appendChild(renderer.domElement)

    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    const phases = new Float32Array(PARTICLE_COUNT)
    const baseX = new Float32Array(PARTICLE_COUNT)
    let halfWidth = 1
    for (let index = 0; index < PARTICLE_COUNT; index += 1) {
      baseX[index] = Math.random() * 2 - 1
      positions[index * 3] = baseX[index]
      positions[index * 3 + 1] = Math.random() * 2 - 1
      positions[index * 3 + 2] = 0
      phases[index] = Math.random() * Math.PI * 2
      const color = new Color(index % 4 === 0 ? '#D9A760' : '#89B894')
      colors[index * 3] = color.r
      colors[index * 3 + 1] = color.g
      colors[index * 3 + 2] = color.b
    }

    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(positions, 3))
    geometry.setAttribute('color', new BufferAttribute(colors, 3))
    const material = new PointsMaterial({
      size: 0.018,
      transparent: true,
      opacity: 0.34,
      vertexColors: true,
      depthWrite: false,
      sizeAttenuation: true,
    })
    const particles = new Points(geometry, material)
    scene.add(particles)

    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      if (!width || !height) return
      const aspect = width / height
      halfWidth = aspect
      camera.left = -aspect
      camera.right = aspect
      camera.top = 1
      camera.bottom = -1
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    }

    // Pause RAF when the tab is hidden or the hero leaves the viewport.
    const stop = () => {
      if (!frameId) return
      window.cancelAnimationFrame(frameId)
      frameId = 0
    }
    const canRender = () => !reducedMotion.matches && !smallViewport.matches && !coarsePointer.matches && !touchDevice
    const animate = (time: number) => {
      frameId = 0
      if (disposed || !heroActive || document.hidden || !canRender()) return
      const seconds = time * 0.00015
      const positionAttribute = geometry.getAttribute('position') as BufferAttribute
      const values = positionAttribute.array as Float32Array
      for (let index = 0; index < PARTICLE_COUNT; index += 1) {
        const yIndex = index * 3 + 1
        values[yIndex] += 0.00012 + (index % 5) * 0.000025
        if (values[yIndex] > 1.05) values[yIndex] = -1.05
        values[index * 3] = baseX[index] * halfWidth + Math.sin(seconds + phases[index]) * 0.035
      }
      positionAttribute.needsUpdate = true
      renderer.render(scene, camera)
      frameId = window.requestAnimationFrame(animate)
    }
    const start = () => {
      if (!heroActive || document.hidden || !canRender() || frameId) return
      frameId = window.requestAnimationFrame(animate)
    }
    const updateActivity = () => {
      if (heroActive && !document.hidden) start()
      else stop()
    }
    const observer = new IntersectionObserver(([entry]) => {
      heroActive = entry.isIntersecting
      updateActivity()
    }, { threshold: 0.01 })
    observer.observe(hero)
    const onVisibilityChange = () => updateActivity()
    const onMotionChange = () => updateActivity()
    const onViewportChange = () => {
      renderer.domElement.hidden = !canRender()
      resize()
      updateActivity()
    }

    resize()
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('resize', resize, { passive: true })
    reducedMotion.addEventListener('change', onMotionChange)
    smallViewport.addEventListener('change', onViewportChange)
    coarsePointer.addEventListener('change', onViewportChange)

    return () => {
      disposed = true
      stop()
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('resize', resize)
      reducedMotion.removeEventListener('change', onMotionChange)
      smallViewport.removeEventListener('change', onViewportChange)
      coarsePointer.removeEventListener('change', onViewportChange)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-70" />
}
