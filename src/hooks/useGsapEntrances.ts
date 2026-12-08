import { useEffect, type RefObject } from 'react'

// Load GSAP after paint and scope every entrance/ScrollTrigger to the portfolio root.
export function useGsapEntrances(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = root.current
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!element || reducedMotion.matches) return

    let cancelled = false
    let animationContext: { revert: () => void } | undefined

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, triggerModule]) => {
      if (cancelled) return
      const gsap = gsapModule.gsap
      const ScrollTrigger = triggerModule.ScrollTrigger
      gsap.registerPlugin(ScrollTrigger)

      // Context cleanup reverts tweens and ScrollTriggers together on unmount.
      animationContext = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('main > section', element).forEach((section) => {
          gsap.fromTo(section, { y: 8, autoAlpha: 0.94 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: { trigger: section, start: 'top 92%', once: true },
          })
        })
      }, element)
    }).catch(() => {
      // Keep the static page fully visible if an optional animation chunk fails to load.
    })

    return () => {
      cancelled = true
      animationContext?.revert()
    }
  }, [root])
}
