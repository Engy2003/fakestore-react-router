import { NavLink, Link } from 'react-router'

export default function Navbar() {
  const getLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? 'bg-blue-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-600'
    }`

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-blue-600">
          FakeStore
        </Link>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={getLinkClass}>
            Products
          </NavLink>
          <NavLink to="/about" className={getLinkClass}>
            About
          </NavLink>
        </div>
      </nav>
    </header>
  )
}