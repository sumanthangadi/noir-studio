import { useEffect } from 'react'

const SERVICES = [
  { icon: '✂️', name: 'Classic Haircut & Styling', desc: 'Scissor or clipper, tailored to your face shape', price: '₹399' },
  { icon: '🪒', name: 'Beard Trim & Shave', desc: 'Hot towel, straight razor, the works', price: '₹299' },
  { icon: '🎨', name: 'Hair Coloring', desc: 'Global, highlights, or fashion color', price: '₹799' },
  { icon: '💆', name: 'Scalp Treatment', desc: 'Deep cleanse and nourishment therapy', price: '₹599' },
  { icon: '💇', name: 'Hair Smoothening', desc: 'Frizz-free, salon-finish straight hair', price: '₹1499' },
  { icon: '🧴', name: 'De-Tan Facial', desc: 'Skin brightening and deep cleansing', price: '₹499' },
  { icon: '✨', name: 'Keratin Treatment', desc: 'Long-lasting keratin-infused smoothness', price: '₹1999' },
  { icon: '🎉', name: 'Party Styling', desc: 'Get event-ready with a fresh cut and style', price: '₹349' },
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

export default function Men() {
  useScrollReveal()

  return (
    <>
      {/* Hero */}
      <section className="service-hero service-hero--men">
        <h1>GENTLEMEN'S EDIT</h1>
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
          "Best fade I've ever had. NOIR STUDIO is the only place I trust."
        </blockquote>
        <cite>— Rohan M.</cite>
      </section>

      {/* Book CTA */}
      <section className="book-cta reveal" id="book">
        <button className="book-cta__button">BOOK YOUR SESSION</button>
      </section>
    </>
  )
}
