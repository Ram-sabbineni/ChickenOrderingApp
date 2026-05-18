import client from './client'

export const loginAdmin = (username, password) =>
  client.post('/api/auth/login', { username, password })
