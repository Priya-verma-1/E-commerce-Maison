import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import api from '../utils/api'
import toast from 'react-hot-toast'

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [showSuccess, setShowSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    address: '',
    city: '',
    zip: '',
    country: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.address || !form.city || !form.country) {
      toast.error('Please fill in all shipping details')
      return
    }
    setLoading(true)
    try {
      const orderItems = cart.map(item => ({
        product: item.product?._id || item.productId,
        quantity: item.quantity,
        price: item.product?.price || item.price,
      }))
      await api.post('/orders', {
        products: orderItems,
        shippingAddress: { address: form.address, city: form.city, zip: form.zip, country: form.country },
        totalPrice: cartTotal + (cartTotal >= 150 ? 0 : 12),
      })
      await clearCart()
      // toast.success('Order placed successfully!')
      setShowSuccess(true)
      navigate('/orders')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  const shipping = cartTotal >= 150 ? 0 : 12
  const total = cartTotal + shipping

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-10">
        <p className="font-mono text-xs text-stone tracking-widest uppercase mb-2">Finalize</p>
        <h1 className="font-display text-5xl font-light text-charcoal">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Forms */}
          <div className="lg:col-span-3 space-y-10">
            {/* Shipping */}
            <section>
              <h2 className="font-display text-2xl font-light text-charcoal mb-6 pb-4 border-b border-sand">
                Shipping Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Full Name</label>
                  <input name="name" value={form.name} onChange={handleChange} required
                    className="w-full border border-sand bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-stone transition-colors" />
                </div>
                <div className="md:col-span-2">
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required
                    className="w-full border border-sand bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-stone transition-colors" />
                </div>
                <div className="md:col-span-2">
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Address</label>
                  <input name="address" value={form.address} onChange={handleChange} required
                    className="w-full border border-sand bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-stone transition-colors" />
                </div>
                <div>
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">City</label>
                  <input name="city" value={form.city} onChange={handleChange} required
                    className="w-full border border-sand bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-stone transition-colors" />
                </div>
                <div>
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">ZIP Code</label>
                  <input name="zip" value={form.zip} onChange={handleChange}
                    className="w-full border border-sand bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-stone transition-colors" />
                </div>
                <div className="md:col-span-2">
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Country</label>
                  <input name="country" value={form.country} onChange={handleChange} required
                    className="w-full border border-sand bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-stone transition-colors" />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <h2 className="font-display text-2xl font-light text-charcoal mb-6 pb-4 border-b border-sand">
                Payment
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Card Number</label>
                  <input name="cardNumber" value={form.cardNumber} onChange={handleChange}
                    placeholder="•••• •••• •••• ••••"
                    className="w-full border border-sand bg-cream px-4 py-3 font-mono text-sm text-charcoal focus:outline-none focus:border-stone transition-colors placeholder-sand" />
                </div>
                <div>
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Expiry</label>
                  <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM / YY"
                    className="w-full border border-sand bg-cream px-4 py-3 font-mono text-sm text-charcoal focus:outline-none focus:border-stone transition-colors placeholder-sand" />
                </div>
                <div>
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">CVV</label>
                  <input name="cvv" value={form.cvv} onChange={handleChange} placeholder="•••"
                    className="w-full border border-sand bg-cream px-4 py-3 font-mono text-sm text-charcoal focus:outline-none focus:border-stone transition-colors placeholder-sand" />
                </div>
              </div>
              {/* <p className="font-mono text-xs text-stone/60 mt-3">
                ⚿ This is a demo — no real payment is processed
              </p> */}
            </section>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-2">
            <div className="bg-cream p-6 sticky top-24">
              <h3 className="font-display text-2xl font-light text-charcoal mb-6">Order Summary</h3>
              <div className="space-y-3 border-b border-sand pb-4 mb-4 max-h-64 overflow-y-auto">
                {cart.map((item) => {
                  const product = item.product || item
                  const price = product?.price || item.price || 0
                  const name = product?.name || item.name
                  const image = product?.image || item.image
                  return (
                    <div key={product?._id || item.productId} className="flex items-center gap-3">
                      <img src={image} alt={name} className="w-12 h-14 object-cover bg-sand/20" />
                      <div className="flex-1 min-w-0">
                        <p className="font-body text-sm text-charcoal truncate">{name}</p>
                        <p className="font-mono text-xs text-stone">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-mono text-sm text-charcoal">${(price * item.quantity).toFixed(2)}</span>
                    </div>
                  )
                })}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-body text-sm text-stone">Subtotal</span>
                  <span className="font-mono text-sm text-charcoal">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-sm text-stone">Shipping</span>
                  <span className="font-mono text-sm text-charcoal">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between pt-4 border-t border-sand mt-2">
                  <span className="font-body font-medium text-charcoal">Total</span>
                  <span className="font-mono text-lg text-charcoal">${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading || cart.length === 0}
                className="w-full mt-6 py-4 bg-charcoal text-ivory font-body text-sm tracking-widest uppercase hover:bg-stone transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><div className="w-4 h-4 border border-ivory border-t-transparent rounded-full animate-spin" /> Processing...</>
                ) : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      </form>

      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-cream rounded-lg shadow-xl p-8 max-w-md w-full text-center animate-fade-in">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-100">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="font-display text-2xl text-charcoal mb-2">Order Placed!</h2>
            <p className="font-body text-sm text-stone mb-6">Your order has been placed successfully. You can track it in the Orders page.</p>
            <button
              onClick={() => setShowSuccess(false)}
              className="px-6 py-3 bg-charcoal text-ivory font-body text-sm tracking-widest uppercase rounded hover:bg-stone transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
