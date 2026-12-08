import { ExternalLink, X } from 'lucide-react'
import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import {
  AmbientLight, BufferGeometry, CatmullRomCurve3, CylinderGeometry, DirectionalLight, EdgesGeometry,
  ExtrudeGeometry, Group, HemisphereLight, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, PerspectiveCamera, PlaneGeometry, PointLight, Raycaster, Scene,
  Shape, SphereGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer, BoxGeometry,
} from 'three'
import { useAppContext } from '../context/AppContext'

type Hobby = { title: string; story: string; link?: { label: string; href: string } }

const hobbies: Hobby[] = [
  { title: 'Coffee & Tolkien', story: 'A quiet armchair, a good coffee, and a return to Tolkien’s generous worlds make a favorite kind of pause.' },
  { title: 'Sea & Waves', story: 'A little sea breeze, a jet-ski ride, and time by the water bring energy and room to reset.' },
  { title: 'Ice Skating', story: 'Gliding across the ice is a joyful reset: find your balance, breathe, and enjoy the movement.' },
  { title: 'Music & Sound', story: 'Headphones on, atmosphere up. My listening moves from Muse and Gorillaz to Amon Amarth, Slaughter to Prevail, and Radiohead.', link: { label: 'Explore Spotify', href: 'https://open.spotify.com/search/Muse%20Gorillaz%20Amon%20Amarth%20Radiohead' } },
  { title: 'Vibe-Coding Lab', story: 'I enjoy trying ideas in code, shaping little interfaces, and seeing what happens when creativity meets a new tool.', link: { label: 'Browse Vercel projects', href: 'https://vercel.com/' } },
  { title: 'Mountains & Trails', story: 'Hiking and mindfulness help me reset; I also enjoy a good workout and watching airplane contrails cross the sky.' },
  { title: 'Friends & Gatherings', story: 'Time with friends brings laughter, connection, and the kind of memories that make ordinary days feel special.' },
]

const pathDepth = (x: number) => Math.sin(x * 0.34) * 0.85 + Math.sin(x * 0.7) * 0.22

// Draw the full journey from low-poly geometry so no hobby artwork blocks loading.
export default function BeyondWorkScene() {
  const { playClickSound } = useAppContext()
  const hostRef = useRef<HTMLDivElement>(null)
  const selectDoorRef = useRef<((index: number) => void) | null>(null)
  const closeDoorRef = useRef<(() => void) | null>(null)
  const selectedIndexRef = useRef<number | null>(null)
  const playSoundRef = useRef(playClickSound)
  const fallbackCloseTimer = useRef(0)
  playSoundRef.current = playClickSound
  const [selectedHobby, setSelectedHobby] = useState<Hobby | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scene = new Scene()
    const camera = new PerspectiveCamera(38, 1, 0.1, 80)
    camera.position.set(0, 8.5, 18)
    camera.lookAt(0, 0.55, 0)

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      host.classList.add('bg-[radial-gradient(ellipse_at_50%_100%,rgba(137,184,148,.13),transparent_65%)]')
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setClearColor(0x17120f, 0)
    renderer.outputColorSpace = 'srgb'
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;'
    host.appendChild(renderer.domElement)

    const geometries = new Set<BufferGeometry>()
    const materials = new Set<MeshStandardMaterial | MeshBasicMaterial | LineBasicMaterial>()
    const keepGeometry = <T extends BufferGeometry>(geometry: T) => { geometries.add(geometry); return geometry }
    const keepMaterial = <T extends MeshStandardMaterial | MeshBasicMaterial | LineBasicMaterial>(material: T) => { materials.add(material); return material }
    const addMesh = (geometry: BufferGeometry, material: MeshStandardMaterial | MeshBasicMaterial) => {
      const mesh = new Mesh(geometry, material)
      scene.add(mesh)
      return mesh
    }

    const groundMaterial = keepMaterial(new MeshStandardMaterial({ color: '#17120F', roughness: 1 }))
    const ground = addMesh(keepGeometry(new PlaneGeometry(34, 27)), groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -0.08

    scene.add(new HemisphereLight('#F5EDE4', '#17120F', 1.15))
    const keyLight = new DirectionalLight('#F5EDE4', 1.8)
    keyLight.position.set(-4, 9, 8)
    scene.add(keyLight)
    const greenGlow = new PointLight('#89B894', 10, 16, 2)
    greenGlow.position.set(-6, 2.6, 0)
    scene.add(greenGlow)
    const amberGlow = new PointLight('#D9A760', 9, 15, 2)
    amberGlow.position.set(6, 2.4, -1)
    scene.add(amberGlow)
    scene.add(new AmbientLight('#89B894', 0.28))

    const pathPoints = Array.from({ length: 25 }, (_, index) => {
      const x = -9 + index * 0.75
      return new Vector3(x, 0.025, pathDepth(x))
    })
    const pathCurve = new CatmullRomCurve3(pathPoints)
    addMesh(keepGeometry(new TubeGeometry(pathCurve, 120, 0.62, 7, false)), keepMaterial(new MeshStandardMaterial({ color: '#8B7556', roughness: 0.94 })))

    const rimCurve = new CatmullRomCurve3(pathPoints.map((point) => new Vector3(point.x, 0.06, point.z + 0.6)))
    addMesh(keepGeometry(new TubeGeometry(rimCurve, 120, 0.018, 5, false)), keepMaterial(new MeshBasicMaterial({ color: '#89B894', transparent: true, opacity: 0.5 })))
    const amberCurve = new CatmullRomCurve3(pathPoints.map((point) => new Vector3(point.x, 0.055, point.z - 0.6)))
    addMesh(keepGeometry(new TubeGeometry(amberCurve, 120, 0.012, 5, false)), keepMaterial(new MeshBasicMaterial({ color: '#D9A760', transparent: true, opacity: 0.38 })))

    const doorShape = new Shape()
    doorShape.moveTo(-0.52, 0)
    doorShape.lineTo(0.52, 0)
    doorShape.lineTo(0.52, 0.92)
    doorShape.quadraticCurveTo(0.52, 1.48, 0, 1.48)
    doorShape.quadraticCurveTo(-0.52, 1.48, -0.52, 0.92)
    doorShape.closePath()
    const doorGeometry = keepGeometry(new ExtrudeGeometry(doorShape, { depth: 0.13, bevelEnabled: true, bevelSegments: 1, steps: 1, bevelSize: 0.035, bevelThickness: 0.035 }))
    const doorEdgeGeometry = keepGeometry(new EdgesGeometry(doorGeometry))
    const doorGroups: Group[] = []
    const hinges: Group[] = []

    hobbies.forEach((_, index) => {
      const x = (index - 3) * 1.95
      const z = pathDepth(x) - 0.75
      const door = new Group()
      door.position.set(x, 0.06, z)
      door.userData.doorIndex = index
      scene.add(door)
      const frameMaterial = keepMaterial(new MeshStandardMaterial({ color: index % 2 === 0 ? '#89B894' : '#D9A760', roughness: 0.6, metalness: 0.12, emissive: index % 2 === 0 ? '#29402E' : '#4A351E', emissiveIntensity: 0.32 }))
      const panelMaterial = keepMaterial(new MeshStandardMaterial({ color: '#34271F', roughness: 0.8, metalness: 0.04 }))
      const panel = new Group()
      panel.position.x = -0.52
      door.add(panel)
      const slab = new Mesh(doorGeometry, panelMaterial)
      slab.position.x = 0.52
      slab.userData.doorIndex = index
      panel.add(slab)
      const edge = new LineSegments(doorEdgeGeometry, keepMaterial(new LineBasicMaterial({ color: index % 2 === 0 ? '#89B894' : '#D9A760', transparent: true, opacity: 0.7 })))
      edge.position.x = 0.52
      edge.userData.doorIndex = index
      panel.add(edge)
      const handle = new Mesh(keepGeometry(new SphereGeometry(0.055, 7, 6)), keepMaterial(new MeshStandardMaterial({ color: '#D9A760', emissive: '#D9A760', emissiveIntensity: 0.38 })))
      handle.position.set(0.88, 0.55, 0.23)
      handle.userData.doorIndex = index
      panel.add(handle)
      const hingeOrb = new Mesh(keepGeometry(new SphereGeometry(0.09, 8, 6)), frameMaterial)
      hingeOrb.position.set(0, 1.62, 0.02)
      hingeOrb.userData.doorIndex = index
      door.add(hingeOrb)
      doorGroups.push(door)
      hinges.push(panel)
    })

    const skater = new Group()
    skater.position.set(-7.65, 0.08, pathDepth(-7.65))
    scene.add(skater)
    const bodyMaterial = keepMaterial(new MeshStandardMaterial({ color: '#89B894', roughness: 0.75 }))
    const creamMaterial = keepMaterial(new MeshStandardMaterial({ color: '#F5EDE4', roughness: 0.7 }))
    const hairMaterial = keepMaterial(new MeshStandardMaterial({ color: '#231B16', roughness: 0.95 }))
    const wheelMaterial = keepMaterial(new MeshStandardMaterial({ color: '#D9A760', roughness: 0.55, metalness: 0.15 }))
    const board = new Mesh(keepGeometry(new BoxGeometry(0.58, 0.08, 0.22)), hairMaterial)
    board.position.y = 0.16
    skater.add(board)
    const torso = new Mesh(keepGeometry(new CylinderGeometry(0.16, 0.22, 0.58, 7)), bodyMaterial)
    torso.position.y = 0.74
    skater.add(torso)
    const head = new Mesh(keepGeometry(new SphereGeometry(0.22, 9, 7)), creamMaterial)
    head.position.y = 1.2
    skater.add(head)
    const hair = new Mesh(keepGeometry(new SphereGeometry(0.225, 8, 6)), hairMaterial)
    hair.position.set(0, 1.3, -0.035)
    skater.add(hair)
    const scarf = new Mesh(keepGeometry(new BoxGeometry(0.31, 0.09, 0.2)), wheelMaterial)
    scarf.position.set(0, 0.96, 0.03)
    skater.add(scarf)
    const armGeometry = keepGeometry(new CylinderGeometry(0.035, 0.045, 0.38, 5))
    for (const side of [-1, 1]) {
      const arm = new Mesh(armGeometry, creamMaterial)
      arm.position.set(side * 0.23, 0.77, 0.02)
      arm.rotation.z = side * -0.44
      skater.add(arm)
      const wheel = new Mesh(keepGeometry(new CylinderGeometry(0.055, 0.055, 0.035, 8)), wheelMaterial)
      wheel.rotation.x = Math.PI / 2
      wheel.position.set(side * 0.2, 0.115, 0.13)
      skater.add(wheel)
    }
    const skaterLight = new PointLight('#89B894', 1.3, 3.5, 2)
    skaterLight.position.set(0, 1, 0.3)
    skater.add(skaterLight)

    camera.aspect = 1
    camera.updateProjectionMatrix()
    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
      renderer.setSize(width, height, false)
      renderer.render(scene, camera)
    }

    let inView = false
    const renderFrame = () => renderer.render(scene, camera)
    let activeTimeline: gsap.core.Timeline | gsap.core.Tween | null = null
    // Stop scene rendering and door motion while offscreen or reduced motion is active.
    const pauseScene = () => {
      gsap.ticker.remove(renderFrame)
      activeTimeline?.pause()
    }
    const resumeScene = () => {
      if (!inView || document.hidden || reducedMotion.matches) { activeTimeline?.pause(); renderFrame(); return }
      activeTimeline?.resume()
      gsap.ticker.add(renderFrame)
    }
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) resumeScene()
      else pauseScene()
    }, { threshold: 0.02 })
    visibilityObserver.observe(host)
    const onVisibilityChange = () => document.hidden ? pauseScene() : resumeScene()
    const onMotionChange = () => reducedMotion.matches ? pauseScene() : resumeScene()
    document.addEventListener('visibilitychange', onVisibilityChange)
    reducedMotion.addEventListener('change', onMotionChange)
    window.addEventListener('resize', resize, { passive: true })
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)

    const raycaster = new Raycaster()
    const pointer = new Vector2()
    let selectionToken = 0
    let clearModalTimer = 0
    // Scope door timelines so unmount cleanup can revert their motion cleanly.
    const animationContext = gsap.context(() => {}, host)
    const selectDoor = animationContext.add('selectDoor', (index: number) => {
      if (index < 0 || index >= hobbies.length) return
      const token = ++selectionToken
      const targetX = (index - 3) * 1.95
      const targetZ = pathDepth(targetX)
      const hobby = hobbies[index]
      window.clearTimeout(clearModalTimer)
      selectedIndexRef.current = index
      setSelectedHobby(hobby)
      setModalOpen(false)
      playSoundRef.current()
      activeTimeline?.kill()
      if (reducedMotion.matches) {
        skater.position.set(targetX, 0.08, targetZ)
        skater.rotation.y = 0
        hinges[index].rotation.y = -0.95
        setModalOpen(true)
        renderFrame()
        return
      }
      activeTimeline = gsap.timeline({ onComplete: () => {
        if (token === selectionToken) setModalOpen(true)
      } })
        .to(skater.position, { x: targetX, z: targetZ, duration: 0.68, ease: 'power2.inOut' }, 0)
        .to(skater.rotation, { y: targetX >= skater.position.x ? Math.PI / 2 : -Math.PI / 2, duration: 0.24, ease: 'power1.out' }, 0)
        .to(skater.rotation, { y: 0, duration: 0.2, ease: 'power1.out' }, 0.5)
        .to(hinges[index].rotation, { y: -0.95, duration: 0.32, ease: 'power2.inOut' }, 0.66)
    }) as (index: number) => void

    const closeDoor = animationContext.add('closeDoor', () => {
      ++selectionToken
      activeTimeline?.kill()
      const index = selectedIndexRef.current
      if (index === null) return
      playSoundRef.current()
      setModalOpen(false)
      if (!reducedMotion.matches) activeTimeline = gsap.to(hinges[index].rotation, { y: 0, duration: 0.24, ease: 'power2.inOut' })
      else { hinges[index].rotation.y = 0; renderFrame() }
      clearModalTimer = window.setTimeout(() => { selectedIndexRef.current = null; setSelectedHobby(null) }, 240)
    }) as () => void
    selectDoorRef.current = selectDoor
    closeDoorRef.current = closeDoor

    const onCanvasPointerUp = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hit = raycaster.intersectObjects(doorGroups, true)[0]?.object
      let target: Object3D | null = hit ?? null
      while (target && typeof target.userData.doorIndex !== 'number') target = target.parent
      if (target && typeof target.userData.doorIndex === 'number') selectDoor(target.userData.doorIndex as number)
    }
    const onCanvasPointerMove = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
      raycaster.setFromCamera(pointer, camera)
      renderer.domElement.style.cursor = raycaster.intersectObjects(doorGroups, true).length ? 'pointer' : 'default'
    }
    renderer.domElement.addEventListener('pointerup', onCanvasPointerUp)
    renderer.domElement.addEventListener('pointermove', onCanvasPointerMove)

    resize()
    return () => {
      // Revert GSAP motion and release scene geometry, materials, and the WebGL context.
      ++selectionToken
      window.clearTimeout(clearModalTimer)
      activeTimeline?.kill()
      animationContext.revert()
      selectDoorRef.current = null
      closeDoorRef.current = null
      pauseScene()
      visibilityObserver.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      reducedMotion.removeEventListener('change', onMotionChange)
      window.removeEventListener('resize', resize)
      renderer.domElement.removeEventListener('pointerup', onCanvasPointerUp)
      renderer.domElement.removeEventListener('pointermove', onCanvasPointerMove)
      geometries.forEach((geometry) => geometry.dispose())
      materials.forEach((material) => material.dispose())
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
      scene.clear()
    }
  }, [])

  useEffect(() => () => window.clearTimeout(fallbackCloseTimer.current), [])

  const selectHobby = (index: number) => {
    if (selectDoorRef.current) selectDoorRef.current(index)
    else {
      window.clearTimeout(fallbackCloseTimer.current)
      playClickSound()
      selectedIndexRef.current = index
      setSelectedHobby(hobbies[index])
      setModalOpen(true)
    }
  }
  const closeModal = () => {
    if (closeDoorRef.current) closeDoorRef.current()
    else {
      playClickSound()
      setModalOpen(false)
      fallbackCloseTimer.current = window.setTimeout(() => { selectedIndexRef.current = null; setSelectedHobby(null) }, 220)
    }
  }

  return <div className="overflow-hidden rounded-3xl border border-accent/20 bg-surface/70 shadow-2xl">
    <div className="relative h-[310px] overflow-hidden bg-[radial-gradient(ellipse_at_50%_70%,rgba(137,184,148,.13),transparent_55%),linear-gradient(180deg,#231B16,#17120F)] sm:h-[400px] lg:h-[460px]">
      <div ref={hostRef} aria-label="Interactive woodland path with seven hobby doors" role="img" className="absolute inset-0" />
      <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-accent/20 bg-canvas/70 px-3 py-2 text-[10px] font-semibold uppercase tracking-[.15em] text-muted backdrop-blur sm:left-6 sm:top-6">A small journey beyond work</div>
      <p className="pointer-events-none absolute bottom-4 left-4 z-10 text-[10px] text-muted/80 sm:bottom-6 sm:left-6">Move along the trail · select a glowing door</p>
    </div>

    <div className="grid grid-cols-2 gap-2 border-t border-ink/10 bg-canvas/55 p-3 sm:grid-cols-4 sm:p-4 lg:grid-cols-7">
      {hobbies.map((hobby, index) => <button key={hobby.title} type="button" onClick={() => selectHobby(index)} className="min-h-11 rounded-xl border border-ink/10 bg-surface/80 px-2 py-2 text-left text-[11px] font-semibold leading-tight text-muted transition-colors hover:border-accent/40 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent sm:px-3">
        <span className="mr-1.5 text-[9px] font-bold tracking-wider text-gold">0{index + 1}</span>{hobby.title}
      </button>)}
    </div>

    {selectedHobby && <div className={`fixed inset-0 z-[100] grid place-items-center bg-[#100D0B]/80 p-4 backdrop-blur-sm transition-opacity duration-200 ${modalOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={(event) => { if (event.target === event.currentTarget) closeModal() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="hobby-title" className={`relative w-full max-w-lg rounded-3xl border border-accent/25 bg-surface p-6 shadow-2xl transition-transform duration-200 sm:p-8 ${modalOpen ? 'scale-100' : 'scale-[.98]'}`}>
        <button type="button" onClick={closeModal} aria-label="Close story" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"><X size={18} /></button>
        <p className="eyebrow">A LITTLE JOY · DOOR {String(hobbies.indexOf(selectedHobby) + 1).padStart(2, '0')}</p>
        <h3 id="hobby-title" className="mt-3 pr-8 font-display text-3xl font-medium text-ink sm:text-4xl">{selectedHobby.title}</h3>
        <p className="mt-4 text-sm leading-7 text-muted">{selectedHobby.story}</p>
        {selectedHobby.link && <a href={selectedHobby.link.href} target="_blank" rel="noreferrer" onClick={playClickSound} className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/25 px-4 py-2.5 text-xs font-semibold text-accent transition-colors hover:bg-accent/10">{selectedHobby.link.label}<ExternalLink size={14} aria-hidden="true" /></a>}
      </section>
    </div>}
  </div>
}
