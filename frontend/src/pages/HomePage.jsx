import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import FoodCard from '../components/FoodCard'
import { getMenuItems } from '../api/menuApi'
import './HomePage.css'

export default function HomePage() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getMenuItems()
      .then((res) => setFeatured(res.data.slice(0, 4)))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <Hero />
      <section className="section container">
        <div className="section-header">
          <h2>Popular Items</h2>
          <Link to="/menu" className="link-arrow">
            View full menu →
          </Link>
        </div>
        {loading ? (
          <p className="loading-text">Loading menu...</p>
        ) : (
          <div className="menu-grid">
            {featured.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
      <section className="promo-banner">
        <div className="container promo-inner">
          <h2>Ready to order?</h2>
          <p>Pick your favorites and checkout in minutes.</p>
          <Link to="/menu" className="btn btn-accent btn-lg">
            Start Ordering
          </Link>
        </div>
      </section>
    </>
  )
}
