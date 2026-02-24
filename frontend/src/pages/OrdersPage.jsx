import { useState, useEffect } from 'react'
import api from '../utils/api'
import { useAuth } from '../context/AuthContext'
import { PageSpinner } from '../components/Spinner'
import toast from 'react-hot-toast'

const STATUS_COLORS = {
  Processing: 'bg-sand/50 text-stone',
  Shipped: 'bg-blue-100 text-blue-700',
  Delivered: 'bg-sage/20 text-sage',
  Cancelled: 'bg-rust/10 text-rust',
}

export default function OrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [showConfirm, setShowConfirm] = useState(false)
  const [orderToDelete, setOrderToDelete] = useState(null)

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true)
      try {
        const { data } = await api.get(`/orders/${user._id}`)
        setOrders(data.orders || data)
      } catch {
        setOrders(dummyData.orders.filter(o => o.user === 'user001'))
      } finally {
        setLoading(false)
      }
    }
    if (user) fetchOrders()
  }, [user])

  // const handleDelete = async (orderId) => {
  //   try {
  //     await api.delete(`/orders/${orderId}`)
  //     setOrders(prev => prev.filter(o => o._id !== orderId))
  //     toast.success('Order deleted')
  //   } catch {
  //     toast.error('Failed to delete order')
  //   }
  // }

  const handleDeleteProduct = async (orderId, productId) => {
    try {
      const { data } = await api.delete(`/orders/${orderId}/products/${productId}`);
      setOrders(prev =>
        prev.map(order =>
          order._id === orderId ? data.order : order
        )
      );
      toast.success("Product deleted from order");
      console.log("Updated orders:", data.order);
    } catch {
      toast.error("Failed to delete product");
    }
  };

  if (loading) return <PageSpinner />

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-10">
        <p className="font-mono text-xs text-stone tracking-widest uppercase mb-2">History</p>
        <h1 className="font-display text-5xl font-light text-charcoal">My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <span className="font-mono text-4xl text-sand mb-4">◎</span>
          <h3 className="font-display text-2xl text-charcoal mb-2">No orders yet</h3>
          <p className="font-body text-sm text-stone">Your order history will appear here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.flatMap((order) =>
            order.products?.map((item, idx) => {
              const product = item.product || item
              const price = Number(product?.price) || 0
              const quantity = Number(item.quantity) || 0
              const total = (price * quantity).toFixed(2)

              return (
                <div key={`${order._id}-${idx}`} className="border border-sand bg-ivory">
                  <div className="p-5 flex items-center gap-6">
                    {product?.image && (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-18 object-cover bg-cream"
                      />
                    )}
                    <div className="flex-1">
                      <p className="font-body text-sm text-charcoal">{product?.name}</p>
                      <p className="font-mono text-xs text-stone">
                        Qty: {quantity} × ${price.toFixed(2)}
                      </p>
                      <p className="font-mono text-xs text-stone">
                        Date: {new Date(order.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <p className="font-mono text-sm text-charcoal">${total}</p>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-sand px-5 pb-4">
                    <span className={`px-3 py-1 text-xs font-body tracking-wider uppercase rounded-sm ${STATUS_COLORS[order.status] || STATUS_COLORS.Processing}`}>
                      {order.status}
                    </span>

                    <button
                      onClick={() => {
                        setOrderToDelete(order._id)
                        setShowConfirm(true)
                      }}
                      className="font-body text-xs text-rust hover:text-charcoal transition-colors tracking-wider uppercase"
                    >
                      Delete Order
                    </button>
                    {/* <button
                      onClick={async () => {
                        await handleDeleteProduct(orderToDelete.orderId, orderToDelete.productId)
                        setShowConfirm(false)
                      }}
                    >
                     Delete Order
                    </button> */}
                  </div>
                </div>
              )
            })
          )}
        </div>
      )}

      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-cream rounded-lg shadow-xl p-8 max-w-md w-full text-center animate-fade-in">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-rust/10">
              <svg className="w-8 h-8 text-rust" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h2 className="font-display text-2xl text-charcoal mb-2">Confirm Deletion</h2>
            <p className="font-body text-sm text-stone mb-6">
              Are you sure you want to delete this order? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={async () => {
                  await handleDeleteProduct(orderToDelete)
                  setShowConfirm(false)
                }}
                className="px-6 py-3 bg-rust text-ivory font-body text-sm tracking-widest uppercase rounded hover:bg-charcoal transition-colors"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="px-6 py-3 bg-sand text-charcoal font-body text-sm tracking-widest uppercase rounded hover:bg-cream transition-colors"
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