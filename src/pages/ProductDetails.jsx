import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProductDetails() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error('Failed to fetch product details')
        }
        const rawText = await response.text()
        if (!rawText) {
          throw new Error('Product not found')
        }
        const data = JSON.parse(rawText)
        setProduct(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchProductDetails()

    return () => controller.abort()
  }, [id])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-600">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="font-medium">Loading product details...</p>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:border-blue-400 hover:text-blue-600 transition-colors cursor-pointer"
        >
          &larr; Back
        </button>
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-6 text-center">
          <p className="font-semibold">{error || 'Product not found'}</p>
        </div>
      </div>
    )
  }

  return (
    <section className="space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-semibold shadow-sm hover:border-blue-400 hover:text-blue-600 transition-colors cursor-pointer"
      >
        &larr; Back
      </button>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 flex items-center justify-center h-80 sm:h-96">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <div className="space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider">
            {product.category}
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
            {product.title}
          </h1>

          {product.rating && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-50 text-amber-700 font-bold">
                &#9733; {product.rating.rate}
              </span>
              <span>({product.rating.count} reviews)</span>
            </div>
          )}

          <p className="text-3xl font-black text-slate-900">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-slate-600 leading-relaxed border-t border-slate-100 pt-5">
            {product.description}
          </p>
        </div>
      </div>
    </section>
  )
}