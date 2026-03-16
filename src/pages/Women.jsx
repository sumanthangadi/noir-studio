import { useEffect } from 'react'

const SERVICES = [
  { icon: '✂️', name: 'Haircut & Blow Dry', desc: 'Precision cuts that move with you', price: '₹499' },
  { icon: '🎨', name: 'Hair Coloring', desc: 'Balayage, highlights, global color', price: '₹999' },
  { icon: '👰', name: 'Bridal Package', desc: 'Full glam: hair, skin, styling for your big day', price: '₹4999' },
  { icon: '💆', name: 'Hair Spa & Treatment', desc: 'Repair, hydrate, and restore shine', price: '₹799' },
  { icon: '🌿', name: 'Keratin Smoothening', desc: '6-month frizz-free smooth hair', price: '₹2499' },
  { icon: '💅', name: 'Facial & Skincare', desc: 'Glow facial with extraction and massage', price: '₹699' },
  { icon: '🔬', name: 'Scalp Micropigmentation', desc: 'Natural-looking density enhancement', price: '₹2999' },
  { icon: '💎', name: 'Pre-Bridal Package', desc: 'Complete prep for your special day', price: '₹3499' },
]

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
      { threshold: 0.1 }
    )

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function Women() {
  useScrollReveal()

  return (
    <>
      {/* Hero */}
      <section className="service-hero service-hero--women">
        <h1>THE WOMEN'S EDIT</h1>
      </section>

      {/* Services */}
      <section className="services-section">
        <h2 className="reveal">Our Services</h2>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div className="service-card reveal" key={i}>
              <div className="service-card__icon">{s.icon}</div>
              <div className="service-card__name">{s.name}</div>
              <div className="service-card__desc">"{s.desc}"</div>
              <div className="service-card__price">{s.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="testimonial reveal">
        <blockquote>
          "I walked out feeling like a completely different person. Absolute magic."
        </blockquote>
        <cite>— Sneha R.</cite>
      </section>

      {/* Book CTA */}
      <section className="book-cta reveal" id="book">
        <button className="book-cta__button">BOOK YOUR SESSION</button>
      </section>
    </>
  )
}
