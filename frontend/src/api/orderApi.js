import client from './client'

export const createOrder = (data) => client.post('/api/orders', data)

export const getOrder = (id) => client.get(`/api/orders/${id}`)

export const getOrdersAdmin = () => client.get('/api/orders')
