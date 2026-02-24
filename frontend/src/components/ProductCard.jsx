import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { user } = useAuth()

  const handleAddToCart = (e) => {
    e.preventDefault()
    if (!user) {
      window.location.href = '/login'
      return
    }
    addToCart(product._id, 1)
  }

  return (
    <Link to={`/products/${product._id}`} className="group block">
      <div className="relative overflow-hidden bg-cream aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {product.stock <= 3 && product.stock > 0 && (
          <span className="absolute top-3 left-3 bg-rust text-ivory text-xs font-mono px-2 py-1">
            Only {product.stock} left
          </span>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-ivory/60 flex items-center justify-center">
            <span className="font-body text-sm text-charcoal tracking-widest uppercase">Sold Out</span>
          </div>
        )}
        {/* Quick add button */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full bg-charcoal text-ivory py-3 font-body text-sm tracking-widest uppercase hover:bg-stone transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add to Cart
          </button>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <div className="flex items-start justify-between">
          <h3 className="font-display text-lg font-light text-charcoal group-hover:text-stone transition-colors leading-tight">
            {product.name}
          </h3>
          <span className="font-mono text-sm text-charcoal ml-2 mt-1">${product.price}</span>
        </div>
        <p className="font-body text-xs text-stone tracking-wider uppercase">{product.category}</p>
        {product.rating && (
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-3 h-3 ${i < Math.round(product.rating) ? 'text-stone' : 'text-sand'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-mono text-xs text-sand">({product.numReviews})</span>
          </div>
        )}
      </div>
    </Link>
  )
}
