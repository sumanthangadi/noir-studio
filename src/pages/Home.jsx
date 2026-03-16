import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import MarqueeBorder from '../components/MarqueeBorder'

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function Home() {
  const navigate = useNavigate()
  useScrollReveal()

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        {/* Men Card */}
        <div className="hero-card-wrapper reveal">
          <MarqueeBorder className="marquee-men" />
          <div
            className="hero-card hero-card--men"
            onClick={() => navigate('/men')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/men')}
          >
            <span className="hero-card__label">MEN →</span>
          </div>
        </div>

        {/* Women Card */}
        <div className="hero-card-wrapper reveal">
          <MarqueeBorder className="marquee-women" />
          <div
            className="hero-card hero-card--women"
            onClick={() => navigate('/women')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/women')}
          >
            <span className="hero-card__label">WOMEN →</span>
          </div>
        </div>
      </section>

      {/* About Strip */}
      <section className="about-strip reveal" id="about">
        <p>
          Crafting confidence since 2015 · Bengaluru's finest · Walk-ins welcome
        </p>
      </section>
    </>
  )
}
