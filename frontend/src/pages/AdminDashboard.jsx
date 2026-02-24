import { useState, useEffect, useRef } from 'react'
import api from '../utils/api'
import dummyData from '../data.json'
import toast from 'react-hot-toast'
import { PageSpinner } from '../components/Spinner'

const STATUS_OPTIONS = ['Processing', 'Shipped', 'Delivered', 'Cancelled']

export default function AdminDashboard() {
  const [tab, setTab] = useState('products')
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [form, setForm] = useState({ name: '', price: '', category: '', description: '', image: null })
  const [saving, setSaving] = useState(false)
  const fileRef = useRef()
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const confirmDeleteProduct = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const [pRes, oRes] = await Promise.all([api.get('/products'), api.get('/orders')])
        setProducts(pRes.data.products || pRes.data)
        setOrders(oRes.data.orders || oRes.data)
      } catch {
        setProducts(dummyData.products)
        setOrders(dummyData.orders)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const openCreate = () => {
    setEditProduct(null)
    setForm({ name: '', price: '', category: '', description: '', image: null })
    setShowModal(true)
  }

  const openEdit = (product) => {
    setEditProduct(product)
    setForm({ name: product.name, price: product.price, category: product.category, description: product.description, image: null })
    setShowModal(true)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const fd = new FormData()
      fd.append('name', form.name)
      fd.append('price', form.price)
      fd.append('category', form.category)
      fd.append('description', form.description)
      if (form.image) fd.append('image', form.image)

      if (editProduct) {
        const { data } = await api.put(`/products/${editProduct._id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } })
        setProducts(products.map(p => p._id === editProduct._id ? (data.product || data) : p))
        toast.success('Product updated')
      } else {
        const { data } = await api.post('/products', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
        setProducts([data.product || data, ...products])
        toast.success('Product created')
      }
      setShowModal(false)
    } catch (err) {
      // fallback for demo
      if (editProduct) {
        setProducts(products.map(p => p._id === editProduct._id ? { ...p, ...form } : p))
        toast.success('Product updated (demo)')
      } else {
        const newP = { ...form, _id: `prod${Date.now()}`, image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80' }
        setProducts([newP, ...products])
        toast.success('Product created (demo)')
      }
      setShowModal(false)
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteProduct = async (id) => {
    // if (!confirm('Delete this product?')) return
    try {
      await api.delete(`/products/${id}`)
    } catch { }
    setProducts(products.filter(p => p._id !== id))
    toast.success('Product deleted')
  }

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}`, { status })
    } catch { }
    setOrders(orders.map(o => o._id === orderId ? { ...o, status } : o))
    toast.success('Status updated')
  }

  const handleDeleteOrder = async (orderId) => {
    // if (!confirm('Delete this order?')) return
    try {
      await api.delete(`/orders/${orderId}`)
    } catch { }
    setOrders(orders.filter(o => o._id !== orderId))
    toast.success('Order deleted')
  }

  const stats = [
    { label: 'Products', value: products.length, icon: '◈' },
    { label: 'Orders', value: orders.length, icon: '◉' },
    { label: 'Revenue', value: `$${orders.reduce((s, o) => s + (o.totalPrice || 0), 0).toLocaleString()}`, icon: '◎' },
    { label: 'Active Orders', value: orders.filter(o => o.status !== 'Delivered').length, icon: '◇' },
  ]

  if (loading) return <PageSpinner />

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      {/* Header */}
      <div className="mb-10">
        <p className="font-mono text-xs text-rust tracking-widest uppercase mb-2">Administration</p>
        <h1 className="font-display text-5xl font-light text-charcoal">Dashboard</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-cream border border-sand p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs text-stone tracking-wider uppercase">{stat.label}</span>
              <span className="font-mono text-lg text-stone">{stat.icon}</span>
            </div>
            <p className="font-display text-3xl font-light text-charcoal">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-sand mb-8">
        {['products', 'orders'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-6 py-3 font-body text-sm tracking-widest uppercase transition-colors ${tab === t ? 'border-b-2 border-charcoal text-charcoal' : 'text-stone hover:text-charcoal'
              }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Products Tab */}
      {tab === 'products' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <p className="font-body text-sm text-stone">{products.length} products</p>
            <button
              onClick={openCreate}
              className="px-5 py-2 bg-charcoal text-ivory font-body text-sm tracking-widest uppercase hover:bg-stone transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
              </svg>
              Add Product
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-sand">
                  {['Product', 'Category', 'Price', 'Stock', 'Actions'].map(h => (
                    <th key={h} className="text-left py-3 px-4 font-mono text-xs text-stone tracking-wider uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id} className="border-b border-sand/50 hover:bg-cream/50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-10 h-12 object-cover bg-cream flex-shrink-0" />
                        <span className="font-body text-sm text-charcoal">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-stone">{p.category}</td>
                    <td className="py-4 px-4 font-mono text-sm text-charcoal">${p.price}</td>
                    <td className="py-4 px-4">
                      <span className={`font-mono text-xs ${p.stock <= 5 ? 'text-rust' : 'text-sage'}`}>
                        {p.stock ?? '—'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <button onClick={() => openEdit(p)} className="font-body text-xs text-stone hover:text-charcoal transition-colors tracking-wider uppercase">Edit</button>
                        {/* <button onClick={() => handleDeleteProduct(p._id)} className="font-body text-xs text-rust hover:text-charcoal transition-colors tracking-wider uppercase">Delete</button> 
                        */}
                        <button
                        onClick={() => confirmDeleteProduct(p._id)}
                        className="font-body text-xs text-rust hover:text-charcoal transition-colors tracking-wider uppercase"
                      >
                        Delete
                      </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div>
          <p className="font-body text-sm text-stone mb-6">{orders.length} orders</p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-sand">
                  {['Order ID', 'Date', 'Total', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left py-3 px-4 font-mono text-xs text-stone tracking-wider uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o._id} className="border-b border-sand/50 hover:bg-cream/50 transition-colors">
                    <td className="py-4 px-4 font-mono text-xs text-stone">#{o._id.slice(-8).toUpperCase()}</td>
                    <td className="py-4 px-4 font-body text-sm text-charcoal">
                      {new Date(o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="py-4 px-4 font-mono text-sm text-charcoal">${o.totalPrice}</td>
                    <td className="py-4 px-4">
                      <select
                        value={o.status}
                        onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                        className="border border-sand bg-cream px-2 py-1 font-body text-xs text-charcoal focus:outline-none focus:border-stone"
                      >
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="py-4 px-4">
                      <button onClick={() => handleDeleteOrder(o._id)} className="font-body text-xs text-rust hover:text-charcoal transition-colors tracking-wider uppercase">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60">
          <div className="bg-ivory w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
            <div className="p-6 border-b border-sand flex items-center justify-between">
              <h2 className="font-display text-2xl font-light text-charcoal">
                {editProduct ? 'Edit Product' : 'New Product'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-stone hover:text-charcoal transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-5">
              {[
                { key: 'name', label: 'Product Name', type: 'text' },
                { key: 'price', label: 'Price ($)', type: 'number' },
                { key: 'category', label: 'Category', type: 'text' },
              ].map(({ key, label, type }) => (
                <div key={key}>
                  <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">{label}</label>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                    required
                    className="w-full border border-sand bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-stone transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  rows={3}
                  required
                  className="w-full border border-sand bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-stone transition-colors resize-none"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">
                  Image {editProduct && '(leave blank to keep current)'}
                </label>
                <div
                  onClick={() => fileRef.current.click()}
                  className="border-2 border-dashed border-sand p-6 text-center cursor-pointer hover:border-stone transition-colors"
                >
                  {form.image ? (
                    <p className="font-body text-sm text-stone">{form.image.name}</p>
                  ) : (
                    <p className="font-body text-sm text-sand">Click to upload image</p>
                  )}
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={e => setForm(p => ({ ...p, image: e.target.files[0] }))}
                  className="hidden"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3 bg-charcoal text-ivory font-body text-sm tracking-widest uppercase hover:bg-stone transition-colors disabled:opacity-60"
                >
                  {saving ? 'Saving...' : editProduct ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 border border-sand text-charcoal font-body text-sm tracking-widest uppercase hover:bg-cream transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60">
          <div className="bg-ivory w-full max-w-sm rounded shadow-lg animate-slide-up">
            <div className="p-6 border-b border-sand">
              <h2 className="font-display text-xl font-light text-charcoal">
                Confirm Deletion
              </h2>
              <p className="mt-2 text-sm font-body text-stone">
                Are you sure you want to delete this product? This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-3 p-6">
              <button
                onClick={() => {
                  handleDeleteProduct(deleteId);
                  setShowDeleteModal(false);
                }}
                className="flex-1 py-2 bg-rust text-ivory font-body text-sm tracking-widest uppercase hover:bg-charcoal transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-2 border border-sand text-charcoal font-body text-sm tracking-widest uppercase hover:bg-cream transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
