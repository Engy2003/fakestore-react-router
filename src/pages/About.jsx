export default function About() {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-sm space-y-4">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
        About This Application
      </h1>
      <p className="text-slate-600 leading-relaxed">
        This project demonstrates client-side routing in React using createBrowserRouter, nested layouts with Outlet, active navigation links via NavLink, URL-driven category filtering with useSearchParams, dynamic product routes via useParams, and programmatic history navigation.
      </p>
    </section>
  )
}