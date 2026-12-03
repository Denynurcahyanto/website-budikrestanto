import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { RefObject } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function useMotionReveals(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-hero-reveal]',
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power2.out',
            delay: 0.12,
          },
        )

        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 22 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                once: true,
              },
            },
          )
        })
      })

      media.add(
        '(prefers-reduced-motion: no-preference) and (min-width: 681px)',
        () => {
          gsap.utils
            .toArray<HTMLElement>('[data-stagger]')
            .forEach((container) => {
              const items = container.querySelectorAll<HTMLElement>(
                '[data-stagger-item]',
              )
              gsap.fromTo(
                items,
                { autoAlpha: 0, y: 18 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.56,
                  stagger: 0.08,
                  ease: 'power2.out',
                  scrollTrigger: {
                    trigger: container,
                    start: 'top 86%',
                    once: true,
                  },
                },
              )
            })
        },
      )

      return () => media.revert()
    },
    { scope },
  )
}
