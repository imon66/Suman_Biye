import { useEffect } from 'react'

// স্ক্রল করলে [data-reveal] অংশগুলো আস্তে আস্তে ফুটে ওঠে
export function useReveal(active) {
  useEffect(() => {
    if (!active) return undefined
    const els = Array.from(document.querySelectorAll('[data-reveal]:not(.is-visible)'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [active])
}
