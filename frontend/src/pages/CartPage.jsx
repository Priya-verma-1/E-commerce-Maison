import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { PageSpinner } from '../components/Spinner'

export default function CartPage() {
  const { cart, cartTotal, loading, updateCartItem, removeCartItem, clearCart } = useCart()
  const navigate = useNavigate()

  if (loading) return <PageSpinner />

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 animate-fade-in">
        <span className="font-mono text-6xl text-sand mb-6">◎</span>
        <h2 className="font-display text-4xl font-light text-charcoal mb-4">Your cart is empty</h2>
        <p className="font-body text-stone mb-8">Discover pieces you'll love</p>
        <Link to="/products" className="px-8 py-3 bg-charcoal text-ivory font-body text-sm tracking-widest uppercase hover:bg-stone transition-colors">
          Shop Now
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-10">
        <p className="font-mono text-xs text-stone tracking-widest uppercase mb-2">Review</p>
        <h1 className="font-display text-5xl font-light text-charcoal">Your Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => {
            const product = item.product || item
            const price = product?.price || item.price || 0
            const image = product?.image || item.image
            const name = product?.name || item.name
            const productId = product?._id || item.productId

            return (
              <div key={productId} className="flex gap-5 py-6 border-b border-sand animate-fade-in">
                <div className="w-24 h-32 flex-shrink-0 bg-cream overflow-hidden">
                  <img src={image} alt={name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-display text-xl font-light text-charcoal">{name}</h3>
                      <p className="font-mono text-sm text-stone mt-1">${price}</p>
                    </div>
                    <button
                      onClick={() => removeCartItem(productId)}
                      className="text-sand hover:text-rust transition-colors ml-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-sand">
                      <button
                        onClick={() => updateCartItem(productId, Math.max(1, item.quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-cream transition-colors"
                      >
                        −
                      </button>
                      <span className="w-8 h-8 flex items-center justify-center font-mono text-sm border-x border-sand">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartItem(productId, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-charcoal hover:bg-cream transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-mono text-sm text-charcoal font-medium">
                      ${(price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}

          <button
            onClick={clearCart}
            className="text-xs font-body text-stone hover:text-rust transition-colors tracking-wider uppercase"
          >
            Clear Cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-cream p-6 sticky top-24">
            <h3 className="font-display text-2xl font-light text-charcoal mb-6">Order Summary</h3>
            <div className="space-y-3 border-b border-sand pb-4 mb-4">
              {cart.map((item) => {
                const product = item.product || item
                const price = product?.price || item.price || 0
                const name = product?.name || item.name
                return (
                  <div key={product?._id || item.productId} className="flex justify-between">
                    <span className="font-body text-sm text-stone">{name} × {item.quantity}</span>
                    <span className="font-mono text-sm text-charcoal">${(price * item.quantity).toFixed(2)}</span>
                  </div>
                )
              })}
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-body text-sm text-stone">Subtotal</span>
              <span className="font-mono text-sm text-charcoal">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-body text-sm text-stone">Shipping</span>
              <span className="font-mono text-sm text-charcoal">{cartTotal >= 150 ? 'Free' : '$12.00'}</span>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-sand mt-4">
              <span className="font-body font-medium text-charcoal">Total</span>
              <span className="font-mono text-lg text-charcoal">
                ${(cartTotal + (cartTotal >= 150 ? 0 : 12)).toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full mt-6 py-4 bg-charcoal text-ivory font-body text-sm tracking-widest uppercase hover:bg-stone transition-colors"
            >
              Proceed to Checkout
            </button>
            <Link to="/products" className="block text-center mt-3 font-body text-xs text-stone hover:text-charcoal transition-colors tracking-wider uppercase">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
