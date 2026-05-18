import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getOrder } from '../api/orderApi'
import './OrderConfirmationPage.css'

export default function OrderConfirmationPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getOrder(id)
      .then((res) => setOrder(res.data))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <section className="section container">
        <p className="loading-text">Loading confirmation...</p>
      </section>
    )
  }

  if (!order) {
    return (
      <section className="section container cart-empty">
        <h1>Order Not Found</h1>
        <Link to="/menu" className="btn btn-primary">
          Back to Menu
        </Link>
      </section>
    )
  }

  return (
    <section className="section container confirmation">
      <div className="confirmation-icon">✓</div>
      <h1>Order Confirmed!</h1>
      <p className="confirmation-id">Order #{order.id}</p>
      <p className="confirmation-msg">
        Thanks, {order.customerName}! We&apos;re preparing your order.
      </p>

      <div className="confirmation-card">
        <div className="confirmation-row">
          <span>Status</span>
          <strong>{order.status}</strong>
        </div>
        <div className="confirmation-row">
          <span>Email</span>
          <span>{order.customerEmail}</span>
        </div>
        <div className="confirmation-row">
          <span>Phone</span>
          <span>{order.customerPhone}</span>
        </div>
        {order.deliveryAddress && (
          <div className="confirmation-row">
            <span>Address</span>
            <span>{order.deliveryAddress}</span>
          </div>
        )}
        <hr />
        <h3>Items</h3>
        <ul className="confirmation-items">
          {order.items.map((item, idx) => (
            <li key={idx}>
              <span>
                {item.itemName} × {item.quantity}
              </span>
              <span>${item.lineTotal.toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="confirmation-total">
          <span>Total</span>
          <strong>${order.totalAmount.toFixed(2)}</strong>
        </div>
      </div>

      <Link to="/menu" className="btn btn-primary">
        Order More
      </Link>
    </section>
  )
}
