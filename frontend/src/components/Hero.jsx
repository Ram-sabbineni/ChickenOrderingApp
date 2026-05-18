import { Link } from 'react-router-dom'
import './Hero.css'

export default function Hero({ compact = false }) {
  if (compact) {
    return (
      <section className="hero hero-compact">
        <div className="container hero-compact-inner">
          <h1>Our Menu</h1>
          <p>Crispy chicken, fresh sides, and ice-cold drinks.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <span className="hero-tag">Fast • Fresh • Crispy</span>
        <h1>Fresh Chicken Meals Delivered Fast</h1>
        <p>
          Crispy sandwiches, golden nuggets, waffle fries, and handcrafted
          lemonade — made fresh every day.
        </p>
        <div className="hero-actions">
          <Link to="/menu" className="btn btn-primary btn-lg">
            Order Now
          </Link>
          <Link to="/menu" className="btn btn-outline btn-lg">
            View Menu
          </Link>
        </div>
      </div>
    </section>
  )
}
