import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from '../api/authApi'
import {
  createMenuItem,
  deleteMenuItem,
  getCategories,
  getMenuItemsAdmin,
  updateMenuItem,
} from '../api/menuApi'
import { getOrdersAdmin } from '../api/orderApi'
import './AdminPage.css'

const emptyForm = {
  name: '',
  description: '',
  price: '',
  imageUrl: '/images/menu/classic-sandwich.jpg',
  categoryId: '',
  isAvailable: true,
}

export default function AdminPage() {
  const navigate = useNavigate()
  const [token, setToken] = useState(localStorage.getItem('adminToken'))
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [loginError, setLoginError] = useState('')
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [tab, setTab] = useState('menu')
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)

  const loadAdminData = async () => {
    const [itemsRes, catsRes] = await Promise.all([
      getMenuItemsAdmin(),
      getCategories(),
    ])
    setItems(itemsRes.data)
    setCategories(catsRes.data)
    if (catsRes.data.length && !form.categoryId) {
      setForm((f) => ({ ...f, categoryId: String(catsRes.data[0].id) }))
    }
  }

  const loadOrders = async () => {
    setOrdersLoading(true)
    try {
      const { data } = await getOrdersAdmin()
      setOrders(data)
    } finally {
      setOrdersLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      loadAdminData().catch(() => {
        localStorage.removeItem('adminToken')
        setToken(null)
      })
    }
  }, [token])

  useEffect(() => {
    if (token && tab === 'orders') {
      loadOrders().catch(() => setOrders([]))
    }
  }, [token, tab])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    try {
      const { data } = await loginAdmin(loginForm.username, loginForm.password)
      localStorage.setItem('adminToken', data.token)
      setToken(data.token)
    } catch {
      setLoginError('Invalid credentials. Try admin / Admin@123')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    setToken(null)
    navigate('/admin')
  }

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const resetForm = () => {
    setForm({
      ...emptyForm,
      categoryId: categories[0] ? String(categories[0].id) : '',
    })
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    const payload = {
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
      imageUrl: form.imageUrl,
      categoryId: parseInt(form.categoryId, 10),
      isAvailable: form.isAvailable,
    }

    try {
      if (editingId) {
        await updateMenuItem(editingId, payload)
        setMessage('Item updated successfully.')
      } else {
        await createMenuItem(payload)
        setMessage('Item created successfully.')
      }
      resetForm()
      await loadAdminData()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Operation failed.')
    }
  }

  const handleEdit = (item) => {
    setEditingId(item.id)
    setForm({
      name: item.name,
      description: item.description,
      price: String(item.price),
      imageUrl: item.imageUrl,
      categoryId: String(item.categoryId),
      isAvailable: item.isAvailable,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this menu item?')) return
    await deleteMenuItem(id)
    setMessage('Item deleted.')
    await loadAdminData()
  }

  if (!token) {
    return (
      <section className="section container admin-login">
        <h1 className="page-title">Admin Login</h1>
        <form className="admin-login-form" onSubmit={handleLogin}>
          {loginError && <p className="error-text">{loginError}</p>}
          <label>
            Username
            <input
              value={loginForm.username}
              onChange={(e) =>
                setLoginForm((p) => ({ ...p, username: e.target.value }))
              }
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm((p) => ({ ...p, password: e.target.value }))
              }
              required
            />
          </label>
          <button type="submit" className="btn btn-primary btn-block">
            Sign In
          </button>
          <p className="admin-hint">Default: admin / Admin@123</p>
        </form>
      </section>
    )
  }

  return (
    <section className="section container admin-dashboard">
      <div className="admin-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <button type="button" className="btn btn-outline" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="admin-tabs">
        <button type="button" className={tab === 'menu' ? 'active' : ''} onClick={() => setTab('menu')}>
          Menu
        </button>
        <button type="button" className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>
          Orders
        </button>
      </div>

      {message && <p className="success-text">{message}</p>}

      {tab === 'orders' && (
        <div className="admin-orders">
          <div className="admin-orders-header">
            <h2>Recent Orders</h2>
            <button type="button" className="btn btn-outline btn-sm" onClick={loadOrders}>
              Refresh
            </button>
          </div>
          {ordersLoading ? (
            <p className="loading-text">Loading orders...</p>
          ) : orders.length === 0 ? (
            <p className="loading-text">No orders yet.</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>
                        <strong>{order.customerName}</strong>
                        <br />
                        <small>{order.customerEmail}</small>
                      </td>
                      <td>{order.customerPhone}</td>
                      <td>${order.totalAmount.toFixed(2)}</td>
                      <td>
                        <span className="status-badge">{order.status}</span>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'menu' && (
      <>
      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Item' : 'Add New Item'}</h2>
        <div className="admin-form-grid">
          <label>
            Name
            <input name="name" value={form.name} onChange={handleFormChange} required />
          </label>
          <label>
            Price
            <input
              name="price"
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={handleFormChange}
              required
            />
          </label>
          <label className="full-width">
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleFormChange}
              rows={2}
              required
            />
          </label>
          <label className="full-width">
            Image path
            <input
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleFormChange}
              placeholder="/images/menu/classic-sandwich.jpg"
              required
            />
          </label>
          <label>
            Category
            <select name="categoryId" value={form.categoryId} onChange={handleFormChange} required>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="isAvailable"
              checked={form.isAvailable}
              onChange={handleFormChange}
            />
            Available
          </label>
        </div>
        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update Item' : 'Add Item'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-outline" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.categoryName}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>{item.isAvailable ? 'Yes' : 'No'}</td>
                <td>
                  <button type="button" onClick={() => handleEdit(item)}>
                    Edit
                  </button>
                  <button type="button" className="danger" onClick={() => handleDelete(item.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </>
      )}
    </section>
  )
}
