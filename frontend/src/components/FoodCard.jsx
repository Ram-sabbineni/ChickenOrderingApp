import { useCart } from '../context/CartContext'
import MenuImage from './MenuImage'
import './FoodCard.css'

export default function FoodCard({ item }) {
  const { addItem } = useCart()

  const handleAdd = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
    })
  }

  return (
    <article className="food-card">
      <div className="food-card-image">
        <MenuImage src={item.imageUrl} alt={item.name} />
      </div>
      <div className="food-card-body">
        <span className="food-card-category">{item.categoryName}</span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="food-card-footer">
          <strong>${item.price.toFixed(2)}</strong>
          <button type="button" className="btn btn-primary btn-sm" onClick={handleAdd}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
