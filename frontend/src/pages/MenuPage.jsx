import { useEffect, useState } from 'react'
import Hero from '../components/Hero'
import CategoryFilter from '../components/CategoryFilter'
import FoodCard from '../components/FoodCard'
import { getCategories, getMenuItems } from '../api/menuApi'

export default function MenuPage() {
  const [categories, setCategories] = useState([])
  const [items, setItems] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data))
      .catch(() => setError('Could not load categories.'))
  }, [])

  useEffect(() => {
    setLoading(true)
    getMenuItems(selectedCategory)
      .then((res) => setItems(res.data))
      .catch(() => setError('Could not load menu. Is the API running on port 5000?'))
      .finally(() => setLoading(false))
  }, [selectedCategory])

  return (
    <>
      <Hero compact />
      <section className="section container">
        <CategoryFilter
          categories={categories}
          selectedId={selectedCategory}
          onSelect={setSelectedCategory}
        />
        {error && <p className="error-text">{error}</p>}
        {loading ? (
          <p className="loading-text">Loading menu...</p>
        ) : (
          <div className="menu-grid">
            {items.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
        {!loading && items.length === 0 && !error && (
          <p className="loading-text">No items in this category.</p>
        )}
      </section>
    </>
  )
}
