import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { createOrder } from '../api/orderApi'
import './CheckoutPage.css'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { items, cartTotal, clearCart } = useCart()
  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    deliveryAddress: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (items.length === 0) {
    return (
      <section className="section container cart-empty">
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
      </section>
    )
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const payload = {
        ...form,
        items: items.map((i) => ({
          menuItemId: i.id,
          quantity: i.quantity,
        })),
      }
      const { data } = await createOrder(payload)
      clearCart()
      navigate(`/order-confirmation/${data.id}`)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to place order. Please try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="section container">
      <h1 className="page-title">Checkout</h1>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Contact & Delivery</h2>
          {error && <p className="error-text">{error}</p>}
          <label>
            Full Name *
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Email *
            <input
              type="email"
              name="customerEmail"
              value={form.customerEmail}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Phone *
            <input
              type="tel"
              name="customerPhone"
              value={form.customerPhone}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Delivery Address
            <textarea
              name="deliveryAddress"
              value={form.deliveryAddress}
              onChange={handleChange}
              rows={3}
              placeholder="Street, city, zip (optional for pickup)"
            />
          </label>
          <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
            {submitting ? 'Placing Order...' : 'Place Order'}
          </button>
        </form>
        <aside className="checkout-summary">
          <h2>Your Order</h2>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="summary-total">
            <span>Total</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}
