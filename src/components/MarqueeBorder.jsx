import { useEffect, useRef, useState } from 'react'

const MARQUEE_TEXT = '✂ HAIRCUT · COLOR · BEARD · STYLE · PRECISION · FADE · TEXTURE · GLOW · '
const REPEATED_TEXT = MARQUEE_TEXT.repeat(20)

export default function MarqueeBorder({ className = '' }) {
  const containerRef = useRef(null)
  const [fast, setFast] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFast(entry.isIntersecting && entry.intersectionRatio > 0.3)
      },
      { threshold: [0, 0.3, 0.6, 1] }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={`marquee-container ${fast ? 'fast' : ''} ${className}`}>
      {/* Top */}
      <div className="marquee-strip marquee-strip--top">
        <span className="marquee-text">{REPEATED_TEXT}</span>
      </div>
      {/* Bottom */}
      <div className="marquee-strip marquee-strip--bottom">
        <span className="marquee-text">{REPEATED_TEXT}</span>
      </div>
      {/* Left */}
      <div className="marquee-strip marquee-strip--left">
        <span className="marquee-text">{REPEATED_TEXT}</span>
      </div>
      {/* Right */}
      <div className="marquee-strip marquee-strip--right">
        <span className="marquee-text">{REPEATED_TEXT}</span>
      </div>
    </div>
  )
}
