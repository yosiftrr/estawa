import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useSiteAnimations(rootRef) {
  useEffect(() => {
    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-kicker', { y: 24, opacity: 0, duration: 0.9, delay: 0.2 })
        .from('.hero-word', { y: 60, opacity: 0, duration: 1.2 }, '-=0.55')
        .from('.hero-latin', { opacity: 0, letterSpacing: '0.9em', duration: 1.1 }, '-=0.7')
        .from('.hero-tag', { y: 20, opacity: 0, duration: 0.9 }, '-=0.7')
        .from('.hero-cta', { y: 16, opacity: 0, duration: 0.8 }, '-=0.6')

      gsap.to('.hero-video', {
        scale: 1.12,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, {
          y: 44,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 86%' },
        })
      })

      gsap.utils.toArray('.parallax img').forEach((image) => {
        gsap.fromTo(image, { yPercent: -6 }, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: image.closest('.parallax'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, rootRef)

    return () => context.revert()
  }, [rootRef])
}
