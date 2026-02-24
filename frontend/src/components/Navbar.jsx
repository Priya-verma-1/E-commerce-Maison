import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { cartCount } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/')
    setProfileOpen(false)
  }

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Shop' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-ivory/90 backdrop-blur-sm border-b border-sand/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="font-display text-2xl font-light tracking-[0.2em] text-charcoal hover:text-stone transition-colors">
            MAISON
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-body text-sm tracking-wider uppercase transition-colors ${
                  location.pathname === link.to
                    ? 'text-charcoal border-b border-charcoal pb-0.5'
                    : 'text-stone hover:text-charcoal'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user?.isAdmin && (
              <Link
                to="/admin"
                className={`font-body text-sm tracking-wider uppercase transition-colors ${
                  location.pathname === '/admin/dashboard' ? 'text-charcoal border-b border-charcoal pb-0.5' : 'text-rust hover:text-charcoal'
                }`}
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            {user && (
              <Link to="/cart" className="relative p-2 text-charcoal hover:text-stone transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-charcoal text-ivory text-xs w-4 h-4 rounded-full flex items-center justify-center font-mono">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* Profile or Auth */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 text-sm text-charcoal hover:text-stone transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-stone flex items-center justify-center text-ivory font-body font-medium text-xs">
                    {user.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-ivory border border-sand shadow-lg animate-fade-in">
                    <div className="px-4 py-3 border-b border-sand">
                      <p className="text-xs text-stone font-body">{user.email}</p>
                      <p className="text-sm font-body font-medium text-charcoal">{user.name}</p>
                    </div>
                    <Link to="/profile" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-charcoal hover:bg-sand/30 transition-colors font-body">Profile</Link>
                    <Link to="/orders" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm text-charcoal hover:bg-sand/30 transition-colors font-body">My Orders</Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-rust hover:bg-sand/30 transition-colors font-body border-t border-sand">
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-3">
                <Link to="/login" className="text-sm font-body text-stone hover:text-charcoal transition-colors tracking-wider uppercase">
                  Sign In
                </Link>
                <Link to="/register" className="px-4 py-1.5 bg-charcoal text-ivory text-sm font-body tracking-wider uppercase hover:bg-stone transition-colors">
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-charcoal"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-sand py-4 animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm tracking-wider uppercase text-charcoal hover:text-stone font-body"
              >
                {link.label}
              </Link>
            ))}
            {user?.role === 'admin' && (
              <Link to="/admin" onClick={() => setMenuOpen(false)} className="block py-2 text-sm tracking-wider uppercase text-rust font-body">
                Admin
              </Link>
            )}
            {!user && (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="block py-2 text-sm tracking-wider uppercase text-charcoal font-body">Sign In</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="block py-2 text-sm tracking-wider uppercase text-charcoal font-body">Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
