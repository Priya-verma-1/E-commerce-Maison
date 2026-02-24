import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../utils/api'
import data from '../data.json'
import ProductCard from '../components/ProductCard'
import { SkeletonCard } from '../components/Spinner'

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data: apiData } = await api.get('/products')
        setProducts((apiData.products || apiData).slice(0, 4))
      } catch {
        // fallback to dummy data
        setProducts(data.products.slice(0, 4))
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] bg-charcoal overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/40 to-transparent" />
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-xl animate-slide-up">
              <p className="font-mono text-xs text-sand/60 tracking-[0.3em] uppercase mb-6">New Collection 2026</p>
              <h1 className="font-display text-6xl md:text-8xl font-light text-ivory leading-none mb-6">
                Dressed<br />
                <em>with intent</em>
              </h1>
              <p className="font-body text-base text-sand/70 mb-10 leading-relaxed max-w-sm">
                Thoughtfully crafted pieces for the modern wardrobe. Luxury natural fibers, refined tailoring.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/products"
                  className="px-8 py-3 bg-ivory text-charcoal font-body text-sm tracking-widest uppercase hover:bg-sand transition-colors"
                >
                  Shop Now
                </Link>
                <Link
                  to="/products"
                  className="px-8 py-3 border border-ivory/40 text-ivory font-body text-sm tracking-widest uppercase hover:bg-ivory/10 transition-colors"
                >
                  Explore
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ivory/40">
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-8 bg-ivory/20 animate-pulse" />
        </div> */}
      </section>

      {/* Categories Strip */}
      {/* <section className="border-b border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-sand">
            {["All", "Tops", "Bottoms", "Dresses", "Outerwear"].filter(c => c !== 'All').map((cat) => (
              <Link
                key={cat}
                to={`/products?category=${cat}`}
                className="py-4 px-6 text-center font-body text-xs tracking-widest uppercase text-stone hover:text-charcoal hover:bg-cream transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section> */}

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              {/* <p className="font-mono text-xs text-stone tracking-widest uppercase mb-2">Handpicked for you</p> */}
              <h2 className="font-display text-4xl md:text-5xl font-light text-charcoal">Featured Pieces</h2>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-2 font-body text-sm text-stone hover:text-charcoal transition-colors tracking-wider uppercase">
              View All
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {loading
              ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
              : products.map((product) => <ProductCard key={product._id} product={product} />)
            }
          </div>

          <div className="text-center mt-12 md:hidden">
            <Link to="/products" className="inline-block px-8 py-3 border border-charcoal text-charcoal font-body text-sm tracking-widest uppercase hover:bg-charcoal hover:text-ivory transition-colors">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80"
                alt="Brand story"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-stone bg-cream hidden md:block" />
            </div>
            <div className="md:pl-8">
              <p className="font-mono text-xs text-stone tracking-widest uppercase mb-4">Our Philosophy</p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-charcoal mb-6 leading-tight">
                Craft over<br />
                <em>commodity</em>
              </h2>
              <p className="font-body text-base text-stone leading-relaxed mb-6">
                Each piece in our collection is made to endure. We partner with artisan producers who share our commitment to responsible manufacturing and exceptional materials.
              </p>
              <p className="font-body text-base text-stone leading-relaxed mb-8">
                From the farms where our natural fibers are grown to the workshops where they're cut and sewn — we know the story of every garment we sell.
              </p>
              <Link to="/products" className="inline-flex items-center gap-2 font-body text-sm text-charcoal tracking-widest uppercase hover:text-stone transition-colors">
                Explore the collection
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-t border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              { icon: '◈', title: 'Free Shipping', desc: 'On all orders over $150' },
              { icon: '◉', title: 'Ethical Production', desc: 'Fair wages, safe conditions' },
              { icon: '◎', title: 'Easy Returns', desc: '30-day hassle-free policy' },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-3">
                <span className="font-mono text-2xl text-stone">{item.icon}</span>
                <h4 className="font-display text-lg font-light text-charcoal">{item.title}</h4>
                <p className="font-body text-sm text-stone">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
