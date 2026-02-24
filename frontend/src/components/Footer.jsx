import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-sand mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="font-display text-3xl font-light tracking-[0.2em] text-ivory mb-4">MAISON</h2>
            <p className="font-body text-sm text-sand/70 leading-relaxed">
              Curated clothing for the discerning individual. Quality over quantity, always.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-ivory mb-4">Shop</h4>
            <ul className="space-y-2">
              {['All Products', 'New Arrivals', 'Sale', 'Gift Cards'].map((item) => (
                <li key={item}>
                  <Link to="/products" className="font-body text-sm text-sand/70 hover:text-ivory transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-ivory mb-4">Account</h4>
            <ul className="space-y-2">
              {[
                { label: 'Sign In', to: '/login' },
                { label: 'Register', to: '/register' },
                { label: 'My Orders', to: '/orders' },
                { label: 'Profile', to: '/profile' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="font-body text-sm text-sand/70 hover:text-ivory transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs tracking-widest uppercase text-ivory mb-4">Contact</h4>
            <ul className="space-y-2 text-sand/70 text-sm font-body">
              <li>hello@maison.com</li>
              <li>+1 (800) 000-0000</li>
              <li className="pt-2">Mon – Fri: 9am – 6pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sand/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-sand/40">© 2025 MAISON. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Shipping'].map((item) => (
              <Link key={item} to="/" className="font-mono text-xs text-sand/40 hover:text-sand transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}












