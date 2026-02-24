import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const { register, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.password || form.password.length < 6) e.password = 'Password must be at least 6 characters'
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    const result = await register(form.name, form.email, form.password)
    if (result.success) navigate('/')
  }

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 animate-fade-in">
      {/* Left Image */}
      <div className="hidden md:block relative">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80"
          alt="Fashion"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/30" />
        <div className="absolute bottom-12 left-12">
          <p className="font-display text-5xl font-light text-ivory leading-tight">
            Join<br /><em>the house</em>
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex items-center justify-center px-6 py-12 bg-ivory">
        <div className="w-full max-w-md">
          <Link to="/" className="font-display text-2xl font-light tracking-[0.2em] text-charcoal block mb-12">
            MAISON
          </Link>

          <div className="mb-8">
            <h1 className="font-display text-4xl font-light text-charcoal mb-2">Create Account</h1>
          </div>

          
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { key: 'name', label: 'Full Name', type: 'text' },
              { key: 'email', label: 'Email', type: 'email' },
              { key: 'password', label: 'Password', type: 'password' },
              { key: 'confirm', label: 'Confirm Password', type: 'password' },
            ].map(({ key, label, type }) => (
              <div key={key}>
                <label className="font-mono text-xs text-stone tracking-wider uppercase block mb-1">{label}</label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                  className={`w-full border bg-cream px-4 py-3 font-body text-sm text-charcoal focus:outline-none transition-colors ${errors[key] ? 'border-rust' : 'border-sand focus:border-stone'}`}
                />
                {errors[key] && <p className="font-body text-xs text-rust mt-1">{errors[key]}</p>}
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-charcoal text-ivory font-body text-sm tracking-widest uppercase hover:bg-stone transition-colors disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <><div className="w-4 h-4 border border-ivory border-t-transparent rounded-full animate-spin" /> Creating...</>
              ) : 'Create Account'}
            </button>
          </form>

          <div className="mb-8 mt-8">
            <p className="font-body text-sm text-stone">
              Already have one?{' '}
              <Link to="/login" className="text-charcoal underline hover:text-stone transition-colors">
                Sign in
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}
