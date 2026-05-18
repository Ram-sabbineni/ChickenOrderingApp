import client from './client'

export const getCategories = () => client.get('/api/categories')

export const getMenuItems = (categoryId) =>
  client.get('/api/menuitems', {
    params: categoryId ? { categoryId } : {},
  })

export const getMenuItemsAdmin = () => client.get('/api/menuitems/admin')

export const createMenuItem = (data) => client.post('/api/menuitems', data)

export const updateMenuItem = (id, data) => client.put(`/api/menuitems/${id}`, data)

export const deleteMenuItem = (id) => client.delete(`/api/menuitems/${id}`)
