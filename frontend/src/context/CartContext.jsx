import { createContext, useContext, useState, useEffect } from 'react'
import api from '../utils/api'
import toast from 'react-hot-toast'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
  const { user } = useAuth()
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) fetchCart()
    else setCart([])
  }, [user])

  const fetchCart = async () => {
    try {
      const { data } = await api.get('/cart')
      // setCart(data.items || data || [])
      setCart([...(data.items || data || [])])
    } catch { }
  }

  const addToCart = async (productId, quantity = 1) => {
    try {
      const { data } = await api.post('/cart/add', { productId, quantity })
      // setCart(data.items || data || [])
      setCart([...(data.items || data || [])])
      toast.success('Added to cart')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart')
    }
  }

  const updateCartItem = async (productId, quantity) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.productId === productId
          ? { ...item, quantity }
          : item
      )
    )

    try {
      const { data } = await api.put('/cart/update', { productId, quantity })
      // setCart(data.items || data || [])
      setCart([...(data.items || data || [])])
    } catch (err) {
      toast.error('Failed to update cart')
    }
  }

  const removeCartItem = async (productId) => {
    try {
      const { data } = await api.delete('/cart/remove', { data: { productId } })
      // setCart(data.items || data || [])
      setCart([...(data.items || data || [])])
      toast.success('Item removed')
    } catch (err) {
      toast.error('Failed to remove item')
    }
  }

  const clearCart = async () => {
    try {
      await api.delete('/cart/clear')
      setCart([])
    } catch { }
  }

  const cartTotal = cart.reduce((sum, item) => {
    const price = item.product?.price || item.price || 0
    return sum + price * (item.quantity || 1)
  }, 0)

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0)

  return (
    <CartContext.Provider value={{ cart, loading, cartTotal, cartCount, fetchCart, addToCart, updateCartItem, removeCartItem, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
