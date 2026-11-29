import { Link } from 'react-router'

export default function Home() {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 shadow-sm text-center">
      <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">
        React Router Practice
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
        Welcome to FakeStore Catalog
      </h1>
      <p className="text-slate-600 max-w-xl mx-auto mb-8 leading-relaxed">
        Browse curated products fetched live from FakeStore API, filter items by category directly via URL search parameters, and inspect product details.
      </p>
      <Link
        to="/products"
        className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
      >
        Explore Products
      </Link>
    </section>
  )
}