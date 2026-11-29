import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm max-w-lg mx-auto my-8">
      <p className="text-6xl font-black text-blue-600 mb-3">404</p>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Page Not Found
      </h1>
      <p className="text-slate-600 mb-6">
        The path you entered does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-colors"
      >
        Back to Home
      </Link>
    </section>
  )
}