import { Link } from 'react-router-dom'
import MenuImage from '../components/MenuImage'
import { useCart } from '../context/CartContext'
import './CartPage.css'

export default function CartPage() {
  const { items, cartTotal, updateQuantity, removeItem } = useCart()

  if (items.length === 0) {
    return (
      <section className="section container cart-empty">
        <h1>Your Cart</h1>
        <p>Your cart is empty. Add something delicious from the menu!</p>
        <Link to="/menu" className="btn btn-primary">
          Browse Menu
        </Link>
      </section>
    )
  }

  return (
    <section className="section container">
      <h1 className="page-title">Your Cart</h1>
      <div className="cart-layout">
        <ul className="cart-list">
          {items.map((item) => (
            <li key={item.id} className="cart-item">
              <MenuImage src={item.imageUrl} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)} each</p>
              </div>
              <div className="cart-item-qty">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <strong className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </strong>
              <button
                type="button"
                className="cart-remove"
                onClick={() => removeItem(item.id)}
                aria-label="Remove item"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>
          <Link to="/checkout" className="btn btn-primary btn-block">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </section>
  )
}
