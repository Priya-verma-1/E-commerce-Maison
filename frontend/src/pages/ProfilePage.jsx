import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProfilePage() {
  const { user, updateProfile, deleteAccount, logout } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', password: '', confirmPassword: '' })
  const [loading, setLoading] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    if (form.password && form.password.length < 6) e.password = 'Min 6 characters'
    if (form.password && form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    setLoading(true)
    const updates = { name: form.name, email: form.email }
    if (form.password) updates.password = form.password
    await updateProfile(updates)
    setLoading(false)
  }

  const handleDelete = async () => {
    const result = await deleteAccount()
    if (result.success) navigate('/')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-10">
        <p className="font-mono text-xs text-stone tracking-widest uppercase mb-2">Account</p>
        <h1 className="font-display text-5xl font-light text-charcoal">My Profile</h1>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-5 mb-10 pb-10 border-b border-sand">
        <div className="w-16 h-16 rounded-full bg-stone flex items-center justify-center text-ivory font-display text-2xl font-light">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <p className="font-display text-xl font-light text-charcoal">{user?.name}</p>
          <p className="font-body text-sm text-stone">{user?.email}</p>
          {user?.role === 'admin' && (
            <span className="inline-block mt-1 px-2 py-0.5 bg-charcoal text-ivory text-xs font-mono tracking-wider">
              ADMIN
            </span>
          )}
        </div>
      </div>

      {/* Update Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="font-display text-2xl font-light text-charcoal">Update Information</h2>

        <div>
          <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Full Name</label>
          <input
            value={form.name}
            onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
            className={`w-full border bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none transition-colors ${errors.name ? 'border-rust' : 'border-sand focus:border-stone'}`}
          />
          {errors.name && <p className="font-body text-xs text-rust mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
            className={`w-full border bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none transition-colors ${errors.email ? 'border-rust' : 'border-sand focus:border-stone'}`}
          />
          {errors.email && <p className="font-body text-xs text-rust mt-1">{errors.email}</p>}
        </div>

        <div className="border-t border-sand pt-6">
          <h3 className="font-display text-xl font-light text-charcoal mb-4">Change Password</h3>
          <div className="space-y-4">
            <div>
              <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">New Password</label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                placeholder="Leave blank to keep current"
                className={`w-full border bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none transition-colors placeholder-sand ${errors.password ? 'border-rust' : 'border-sand focus:border-stone'}`}
              />
              {errors.password && <p className="font-body text-xs text-rust mt-1">{errors.password}</p>}
            </div>
            <div>
              <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">Confirm New Password</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={e => setForm(p => ({ ...p, confirmPassword: e.target.value }))}
                className={`w-full border bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none transition-colors ${errors.confirmPassword ? 'border-rust' : 'border-sand focus:border-stone'}`}
              />
              {errors.confirmPassword && <p className="font-body text-xs text-rust mt-1">{errors.confirmPassword}</p>}
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-charcoal text-ivory font-body text-sm tracking-widest uppercase hover:bg-stone transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? <><div className="w-4 h-4 border border-ivory border-t-transparent rounded-full animate-spin" /> Saving...</> : 'Save Changes'}
        </button>
      </form>

      {/* Danger Zone */}
      <div className="mt-16 pt-8 border-t border-sand">
        <h3 className="font-display text-xl font-light text-rust mb-4">Danger Zone</h3>
        {!deleteConfirm ? (
          <button
            onClick={() => setDeleteConfirm(true)}
            className="px-6 py-2 border border-rust text-rust font-body text-sm tracking-wider uppercase hover:bg-rust hover:text-ivory transition-colors"
          >
            Delete Account
          </button>
        ) : (
          <div className="bg-cream border border-rust p-4">
            <p className="font-body text-sm text-charcoal mb-4">
              Are you sure? This action cannot be undone. All your data will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDelete}
                className="px-6 py-2 bg-rust text-ivory font-body text-sm tracking-wider uppercase hover:bg-charcoal transition-colors"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(false)}
                className="px-6 py-2 border border-sand text-charcoal font-body text-sm tracking-wider uppercase hover:bg-sand/30 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
