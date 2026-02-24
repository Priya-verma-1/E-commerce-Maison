import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../utils/api'
import dummyData from '../data.json'
import ProductCard from '../components/ProductCard'
import Pagination from '../components/Pagination'
import { SkeletonCard } from '../components/Spinner'

// const ITEMS_PER_PAGE = 9


export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All')
  const [priceRange, setPriceRange] = useState('All')
  const [sort, setSort] = useState('default')

  const [itemsPerPage, setItemsPerPage] = useState(9)

useEffect(() => {
  const updateItemsPerPage = () => {
    if (window.innerWidth < 640) {
      // Mobile screens (<640px)
      setItemsPerPage(8)
    } else {
      // Tablet & desktop
      setItemsPerPage(9)
    }
  }

  updateItemsPerPage()
  window.addEventListener('resize', updateItemsPerPage)
  return () => window.removeEventListener('resize', updateItemsPerPage)
}, [])

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const { data } = await api.get('/products')
        setProducts(data.products || data)
      } catch {
        setProducts(dummyData.products)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  // Filter & sort
  const filtered = products
    .filter((p) => {
      const matchCat = category === 'All' || p.category === category
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase())
      const matchPrice =
        priceRange === 'All' ||
        (priceRange === 'under100' && p.price < 100) ||
        (priceRange === '100-800' && p.price >= 100 && p.price <= 800) ||
        (priceRange === 'over800' && p.price > 800)
      return matchCat && matchSearch && matchPrice
    })
    .sort((a, b) => {
      if (sort === 'priceLow') return a.price - b.price
      if (sort === 'priceHigh') return b.price - a.price
      if (sort === 'rating') return (b.rating || 0) - (a.rating || 0)
      return 0
    })

  const totalPages = Math.ceil(filtered.length / itemsPerPage)
  const paginated = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage)

  const handleSearch = (e) => {
    setSearch(e.target.value)
    setPage(1)
  }

  const handleCategory = (cat) => {
    setCategory(cat)
    setPage(1)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      {/* Header */}
      <div className="mb-10">
        {/* <p className="font-mono text-xs text-stone tracking-widest uppercase mb-2">Discover</p> */}
        <h1 className="font-display text-5xl font-light text-charcoal">All Products</h1>
        <p className="font-body text-sm text-stone mt-2">{filtered.length} items</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-56 flex-shrink-0">
          <div className="sticky top-24 space-y-8">
            {/* Search */}
            <div>
              <label className="font-mono text-xs text-stone tracking-widest uppercase block mb-3">Search</label>
              <div className="relative">
                <input
                  type="text"
                  value={search}
                  onChange={handleSearch}
                  placeholder="Search products..."
                  className="w-full border border-sand bg-cream px-3 py-2 font-body text-sm text-charcoal placeholder-sand focus:outline-none focus:border-stone transition-colors pr-8"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="absolute right-2 top-2.5 h-4 w-4 text-stone" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="font-mono text-xs text-stone tracking-widest uppercase block mb-3">Category</label>
              <div className="space-y-1">
                {["All", "Men", "Women", "Kids"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategory(cat)}
                    className={`block w-full text-left px-3 py-1.5 font-body text-sm transition-colors ${
                      category === cat
                        ? 'text-charcoal bg-sand/40 font-medium'
                        : 'text-stone hover:text-charcoal'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <label className="font-mono text-xs text-stone tracking-widest uppercase block mb-3">Price</label>
              <div className="space-y-1">
                {[
                  { value: 'All', label: 'All Prices' },
                  { value: 'under100', label: 'Under $100' },
                  { value: '100-800', label: '$100 – $800' },
                  { value: 'over800', label: 'Over $800' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => { setPriceRange(opt.value); setPage(1) }}
                    className={`block w-full text-left px-3 py-1.5 font-body text-sm transition-colors ${
                      priceRange === opt.value
                        ? 'text-charcoal bg-sand/40 font-medium'
                        : 'text-stone hover:text-charcoal'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="font-mono text-xs text-stone tracking-widest uppercase block mb-3">Sort By</label>
              <select
                value={sort}
                onChange={(e) => { setSort(e.target.value); setPage(1) }}
                className="w-full border border-sand bg-cream px-3 py-2 font-body text-sm text-charcoal focus:outline-none focus:border-stone transition-colors"
              >
                <option value="default">Default</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="rating">Best Rated</option>
              </select>
            </div>

            {/* Clear */}
            {(category !== 'All' || priceRange !== 'All' || search || sort !== 'default') && (
              <button
                onClick={() => { setCategory('All'); setPriceRange('All'); setSearch(''); setSort('default'); setPage(1) }}
                className="text-xs font-body text-rust hover:text-charcoal transition-colors tracking-wider uppercase"
              >
                Clear Filters
              </button>
            )}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
              {[...Array(itemsPerPage)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span className="font-mono text-4xl text-sand mb-4">◎</span>
              <h3 className="font-display text-2xl text-charcoal mb-2">No products found</h3>
              <p className="font-body text-sm text-stone">Try adjusting your filters</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {paginated.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
              <Pagination current={page} total={totalPages} onChange={setPage} />
            </>
          )}
        </div>
        
      </div>
    </div>
  )
}
