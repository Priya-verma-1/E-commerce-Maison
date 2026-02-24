import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../utils/api'
import dummyData from '../data.json'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { PageSpinner } from '../components/Spinner'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const { user } = useAuth()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const { data } = await api.get(`/products/${id}`)
        setProduct(data.product || data)
      } catch {
        const found = dummyData.products.find(p => p._id === id)
        setProduct(found || null)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  const handleAddToCart = async () => {
    if (!user) { window.location.href = '/login'; return }
    setAdding(true)
    await addToCart(product._id, quantity)
    setAdding(false)
  }

  if (loading) return <PageSpinner />
  if (!product) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h2 className="font-display text-3xl text-charcoal mb-4">Product Not Found</h2>
      <Link to="/products" className="font-body text-sm text-stone hover:text-charcoal uppercase tracking-wider">← Back to Products</Link>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      {/* Breadcrumb */}
      {/* <nav className="flex items-center gap-2 font-mono text-xs text-stone mb-8">
        <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-charcoal transition-colors">Products</Link>
        <span>/</span>
        <span className="text-charcoal">{product.name}</span>
      </nav> */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image */}
        <div className="relative w-[80%] md:w-[50%] mx-auto mt-6">
          <div className="aspect-[3/4] bg-cream overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.stock <= 3 && product.stock > 0 && (
            <div className="absolute top-4 left-4 bg-rust text-ivory text-xs font-mono px-3 py-1">
              Only {product.stock} left
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          <p className="font-mono text-xs text-stone tracking-widest uppercase mb-2">{product.category}</p>
          <h1 className="font-display text-5xl font-light text-charcoal mb-4">{product.name}</h1>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-3 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'text-stone' : 'text-sand'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="font-mono text-sm text-stone">{product.rating} ({product.numReviews} reviews)</span>
            </div>
          )}

          <p className="font-mono text-3xl text-charcoal mb-6">${product.price}</p>

          <p className="font-body text-base text-stone leading-relaxed mb-8">{product.description}</p>

          <div className="border-t border-sand pt-8 space-y-4">
            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="font-body text-sm text-charcoal">Quantity</span>
              <div className="flex items-center border border-sand">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-charcoal hover:bg-cream transition-colors"
                >
                  −
                </button>
                <span className="w-9 h-9 flex items-center justify-center font-mono text-sm text-charcoal border-x border-sand">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock || 99, q + 1))}
                  className="w-9 h-9 flex items-center justify-center text-charcoal hover:bg-cream transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || adding}
              className="w-full py-4 bg-charcoal text-ivory font-body text-sm tracking-widest uppercase hover:bg-stone transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {adding ? (
                <><div className="w-4 h-4 border border-ivory border-t-transparent rounded-full animate-spin" />Adding...</>
              ) : product.stock === 0 ? 'Sold Out' : 'Add to Cart'}
            </button>

            {/* Stock */}
            {product.stock > 0 && product.stock <= 10 && (
              <p className="font-mono text-xs text-rust text-center">{product.stock} items in stock</p>
            )}
          </div>

          {/* Details */}
          <div className="border-t border-sand mt-8 pt-6 space-y-3">
            {[
              { label: 'Free returns', desc: 'Within 30 days' },
              { label: 'Secure checkout', desc: 'SSL encrypted payment' },
              { label: 'Ethical made', desc: 'Fair trade certified' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-sage flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-body text-sm text-stone"><strong className="text-charcoal font-medium">{item.label}</strong> — {item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
