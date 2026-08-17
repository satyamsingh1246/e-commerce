import { useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const emptyForm = {
  title: '',
  price: '',
  category: '',
  description: '',
  image: '',
}

const CreateProduct = () => {
  const navigate = useNavigate()
  const currentUser = useSelector((state) => state.userReducer.currentUser)
  const isDark = document.documentElement.classList.contains('dark')
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!currentUser || !currentUser.isAdmin) {
      setError('Only the logged-in admin can create products.')
      return
    }

    if (!form.title || !form.price || !form.category) {
      setError('Title, price and category are required.')
      return
    }

    try {
      setLoading(true)
      setError('')

      const payload = {
        title: form.title,
        price: Number(form.price),
        category: form.category,
        description:
          form.description || 'Admin created product for this store.',
        image:
          form.image ||
          'https://via.placeholder.com/600x600?text=New+Product',
        rating: {
          rate: 0,
          count: 0,
        },
        createdBy: currentUser.id,
        createdByName: currentUser.username,
      }

      const response = await fetch('http://localhost:3000/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('Product save failed')
      }

      alert('Product saved successfully!')
      setForm(emptyForm)
      navigate('/admin/update-product')
    } catch (err) {
      console.error(err)
      setError('Something went wrong while saving the product.')
    } finally {
      setLoading(false)
    }
  }

  if (!currentUser || !currentUser.isAdmin) {
    return (
      <div className={isDark ? 'rounded-2xl border border-amber-700 bg-amber-950/40 p-6 text-amber-200' : 'rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-800'}>
        <h2 className="text-2xl font-bold">Access denied</h2>
        <p className="mt-2">Only admins can manage products.</p>
        <button
          onClick={() => navigate('/login')}
          className={isDark ? 'mt-4 rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-500' : 'mt-4 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white'}
        >
          Login as admin
        </button>
      </div>
    )
  }

  return (
    <div className={isDark ? 'rounded-3xl border border-slate-700 bg-slate-900/80 p-8 shadow-[0_25px_60px_rgba(15,23,42,0.6)]' : 'rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60'}>
      <h2 className={isDark ? 'text-3xl font-black text-slate-100' : 'text-3xl font-black text-slate-900'}>Create Product</h2>
      <p className={isDark ? 'mt-3 text-slate-300' : 'mt-3 text-slate-600'}>
        Logged in as <span className="font-semibold">{currentUser.username}</span>
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Product title"
          className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3'}
        />
        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Product price"
          type="number"
          min="0"
          step="0.01"
          className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3'}
        />
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Product category"
          className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3'}
        />
        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image URL (optional)"
          className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3'}
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description (optional)"
          rows="4"
          className={isDark ? 'w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-violet-500' : 'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3'}
        />

        {error && (
          <div className={isDark ? 'rounded-xl border border-red-700 bg-red-950/40 px-3 py-2 text-sm text-red-300' : 'rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700'}>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-violet-600 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-violet-400"
        >
          {loading ? 'Saving...' : 'Save Product'}
        </button>
      </form>
    </div>
  )
}

export default CreateProduct
