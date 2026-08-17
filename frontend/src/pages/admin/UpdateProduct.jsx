import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'

const emptyForm = {
  title: '',
  price: '',
  category: '',
  description: '',
  image: '',
}

const UpdateProduct = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const currentUser = useSelector((state) => state.userReducer.currentUser)
  const isDark = document.documentElement.classList.contains('dark')
  const [products, setProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchAdminProducts = async () => {
    if (!currentUser || !currentUser.isAdmin) return

    try {
      const response = await fetch('http://localhost:3000/products')
      const data = await response.json()
      const adminProducts = data.filter(
        (product) => String(product.createdBy) === String(currentUser.id)
      )

      setProducts(adminProducts)

      if (!id) {
        return
      }

      const product = adminProducts.find(
        (item) => String(item.id) === String(id)
      )

      if (!product) {
        setSelectedProduct(null)
        setForm(emptyForm)
        return
      }

      setSelectedProduct(product)
      setForm({
        title: product.title || '',
        price: product.price || '',
        category: product.category || '',
        description: product.description || '',
        image: product.image || '',
      })
    } catch (err) {
      console.error('Failed to load admin products:', err)
    }
  }

  useEffect(() => {
    fetchAdminProducts()
  }, [currentUser, id])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleUpdate = async (event) => {
    event.preventDefault()

    if (!selectedProduct) {
      setError('Select a product first.')
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await fetch(`http://localhost:3000/products/${selectedProduct.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: form.title,
          price: Number(form.price),
          category: form.category,
          description: form.description,
          image: form.image,
          createdBy: currentUser.id,
          createdByName: currentUser.username,
        }),
      })

      if (!response.ok) {
        throw new Error('Product update failed')
      }

      alert('Product updated successfully!')
      navigate('/admin/update-product')
    } catch (err) {
      console.error(err)
      setError('Failed to update product.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (productId) => {
    if (!productId) return

    const confirmDelete = window.confirm('Delete this product?')
    if (!confirmDelete) return

    try {
      const response = await fetch(`http://localhost:3000/products/${productId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Delete failed')
      }

      if (String(productId) === String(id)) {
        navigate('/admin/update-product')
      }

      setProducts((prev) => prev.filter((item) => item.id !== productId))
      alert('Product deleted successfully!')
    } catch (err) {
      console.error(err)
      setError('Failed to delete product.')
    }
  }

  if (!currentUser || !currentUser.isAdmin) {
    return (
      <div className={isDark ? 'rounded-2xl border border-amber-700 bg-amber-950/40 p-6 text-amber-200' : 'rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-800'}>
        <h2 className="text-2xl font-bold">Access denied</h2>
        <p className="mt-2">Only admins can update products.</p>
        <button
          onClick={() => navigate('/login')}
          className={isDark ? 'mt-4 rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500' : 'mt-4 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white'}
        >
          Login as admin
        </button>
      </div>
    )
  }

  if (!id) {
    return (
      <div className={isDark ? 'rounded-3xl border border-slate-700 bg-slate-900/80 p-8 shadow-[0_25px_60px_rgba(15,23,42,0.6)]' : 'rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60'}>
        <h2 className={isDark ? 'text-3xl font-black text-slate-100' : 'text-3xl font-black text-slate-900'}>Your Products</h2>
        <p className={isDark ? 'mt-3 text-slate-300' : 'mt-3 text-slate-600'}>
          Products owned by <span className="font-semibold">{currentUser.username}</span>
        </p>

        {products.length === 0 ? (
          <div className={isDark ? 'mt-6 rounded-2xl border border-dashed border-slate-600 bg-slate-800/60 p-4 text-sm text-slate-300' : 'mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600'}>
            No products created by this admin yet.
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className={isDark ? 'overflow-hidden rounded-[1.5rem] border border-slate-700 bg-slate-900 shadow-sm transition hover:border-violet-500' : 'overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition hover:border-violet-200'}
              >
                <div className={isDark ? 'flex h-48 items-center justify-center bg-slate-800 p-5' : 'flex h-48 items-center justify-center bg-slate-50 p-5'}>
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>

                <div className="space-y-3 p-4">
                  <div className="space-y-1">
                    <h3 className={isDark ? 'line-clamp-2 text-base font-bold text-slate-100' : 'line-clamp-2 text-base font-bold text-slate-900'}>
                      {product.title}
                    </h3>
                    <p className={isDark ? 'text-xs uppercase tracking-[0.18em] text-slate-400' : 'text-xs uppercase tracking-[0.18em] text-slate-500'}>
                      {product.category || 'General'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={isDark ? 'text-lg font-black text-slate-50' : 'text-lg font-black text-slate-900'}>
                      ${Number(product.price || 0).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/update-product/${product.id}`)}
                      className={isDark ? 'flex-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-xs font-bold text-violet-300' : 'flex-1 rounded-full border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-bold text-violet-700'}
                    >
                      Update
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(product.id)}
                      className="flex-1 rounded-full bg-red-500 px-3 py-2 text-xs font-bold text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={isDark ? 'rounded-3xl border border-slate-700 bg-slate-900/80 p-8 shadow-[0_25px_60px_rgba(15,23,42,0.6)]' : 'rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60'}>
      <button
        type="button"
        onClick={() => navigate('/admin/update-product')}
        className={isDark ? 'mb-5 text-sm font-semibold text-slate-300 hover:text-slate-100' : 'mb-5 text-sm font-semibold text-slate-600 hover:text-slate-900'}
      >
        ← Back to products
      </button>

      <h2 className={isDark ? 'text-3xl font-black text-slate-100' : 'text-3xl font-black text-slate-900'}>Edit Product</h2>

      {selectedProduct ? (
        <form onSubmit={handleUpdate} className={isDark ? 'mt-8 space-y-4 rounded-2xl border border-slate-700 bg-slate-800 p-5' : 'mt-8 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5'}>
          <div className={isDark ? 'text-sm font-semibold uppercase tracking-[0.18em] text-slate-400' : 'text-sm font-semibold uppercase tracking-[0.18em] text-slate-500'}>
            Updating: {selectedProduct.title}
          </div>

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Updated title"
            className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3'}
          />
          <input
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Updated price"
            type="number"
            min="0"
            step="0.01"
            className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3'}
          />
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Updated category"
            className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3'}
          />
          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Image URL"
            className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3'}
          />
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Updated description"
            rows="4"
            className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3'}
          />

          {error && (
            <div className={isDark ? 'rounded-xl border border-red-700 bg-red-950/40 px-3 py-2 text-sm text-red-300' : 'rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700'}>
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-violet-600 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-violet-400"
            >
              {loading ? 'Updating...' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={() => handleDelete(selectedProduct.id)}
              className="rounded-full bg-red-500 px-5 py-3 text-sm font-bold text-white"
            >
              Delete
            </button>
          </div>
        </form>
      ) : (
        <div className={isDark ? 'mt-6 rounded-2xl border border-amber-700 bg-amber-950/40 p-5 text-amber-200' : 'mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-800'}>
          Product not found in your admin products.
        </div>
      )}
    </div>
  )
}

export default UpdateProduct
