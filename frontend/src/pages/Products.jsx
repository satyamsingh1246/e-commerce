import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { asyncgetproducts } from '../store/actions/productActions'

const Products = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const products = useSelector((state) => state.productReducer.products)
  const currentUser = useSelector((state) => state.userReducer.currentUser)
  const [loading, setLoading] = useState(true)
  const [addingId, setAddingId] = useState(null)
  const [quantities, setQuantities] = useState({})
  const isDark = document.documentElement.classList.contains('dark')

  useEffect(() => {
    const loadProducts = async () => {
      try {
        await dispatch(asyncgetproducts())
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [dispatch])

  const updateQuantity = (productId, change) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + change),
    }))
  }

  const addToCart = async (product) => {
    const qty = quantities[product.id] || 1

    if (!currentUser) {
      alert('Please login first to add items to cart')
      navigate('/login')
      return
    }

    try {
      setAddingId(product.id)

      const response = await fetch('http://localhost:3000/cart')
      if (!response.ok) throw new Error('Failed to fetch cart')

      const cart = await response.json()
      const existingProduct = cart.find(
        (item) =>
          String(item.productId) === String(product.id) &&
          String(item.userId) === String(currentUser.id)
      )

      if (existingProduct) {
        await fetch(`http://localhost:3000/cart/${existingProduct.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            quantity: existingProduct.quantity + qty,
          }),
        })
      } else {
        await fetch('http://localhost:3000/cart', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            productId: product.id,
            name: product.title,
            title: product.title,
            image: product.image,
            price: product.price,
            quantity: qty,
            userId: currentUser.id,
          }),
        })
      }

      alert('Product added to cart!')
    } catch (error) {
      console.error(error)
      alert('Failed to add product')
    } finally {
      setAddingId(null)
    }
  }

  if (loading) {
    return (
      <div className="py-6 text-sm font-medium text-slate-600">
        Loading products...
      </div>
    )
  }

  return (
    <div className="space-y-4 py-2">
      <h2 className="text-2xl font-bold text-slate-900">
        Products
      </h2>

      {products.length === 0 ? (
        <p className="text-sm text-slate-600">
          No products found. Start json-server to load data.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <article
              key={item.id}
              onClick={() => navigate(`/products/${item.id}`)}
              className={
                isDark
                  ? 'product-card glow-hover flex cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border border-slate-700 bg-[#0b1120] p-4 shadow-[0_20px_50px_rgba(15,23,42,0.7)] backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(124,58,237,0.25)]'
                  : 'product-card glow-hover flex cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border border-violet-100 bg-gradient-to-br from-white via-violet-50/70 to-indigo-50/80 p-4 shadow-[0_20px_50px_rgba(76,29,149,0.10)] backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(124,58,237,0.18)]'
              }
            >
              <div className={isDark ? 'flex h-52 items-center justify-center rounded-[1.3rem] bg-[#111827] p-4' : 'flex h-52 items-center justify-center rounded-[1.3rem] bg-gradient-to-br from-slate-100 via-violet-100 to-indigo-100 p-4'}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain drop-shadow-xl"
                />
              </div>

              <div className="mt-4 flex min-h-[134px] flex-col">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-violet-500">
                  {item.category}
                </p>

                <h3 className={isDark ? 'mt-2 line-clamp-2 flex-1 text-lg font-bold text-slate-100' : 'mt-2 line-clamp-2 flex-1 text-lg font-bold text-slate-900'}>
                  {item.title}
                </h3>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className={isDark ? 'text-2xl font-black text-slate-50' : 'text-2xl font-black text-slate-900'}>
                    ${item.price}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/products/${item.id}`)
                    }}
                    className={
                      isDark
                        ? 'rounded-full border border-slate-600 bg-slate-800 px-3 py-2 text-xs font-bold text-slate-100 hover:border-violet-400 hover:text-violet-300'
                        : 'rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-violet-200 hover:text-violet-700'
                    }
                  >
                    View
                  </button>
                </div>
              </div>

              <div className="mt-auto pt-4">
                <div className="flex items-center justify-between gap-2">
                  <div className={isDark ? 'flex items-center overflow-hidden rounded-full border border-slate-600 bg-slate-800' : 'flex items-center overflow-hidden rounded-full border border-slate-300 bg-slate-50'}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        updateQuantity(item.id, -1)
                      }}
                      className={isDark ? 'flex h-9 w-9 items-center justify-center text-lg font-bold text-slate-200 hover:bg-slate-700' : 'flex h-9 w-9 items-center justify-center text-lg font-bold text-slate-600 hover:bg-slate-200'}
                    >
                      −
                    </button>

                    <span className={isDark ? 'flex h-9 w-10 items-center justify-center text-sm font-semibold text-slate-100' : 'flex h-9 w-10 items-center justify-center text-sm font-semibold text-slate-900'}>
                      {quantities[item.id] || 1}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        updateQuantity(item.id, 1)
                      }}
                      className={isDark ? 'flex h-9 w-9 items-center justify-center text-lg font-bold text-slate-200 hover:bg-slate-700' : 'flex h-9 w-9 items-center justify-center text-lg font-bold text-slate-600 hover:bg-slate-200'}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={addingId === item.id}
                    onClick={(e) => {
                      e.stopPropagation()
                      addToCart(item)
                    }}
                    className="rounded-full bg-gradient-to-r from-slate-900 to-violet-700 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:brightness-110 disabled:opacity-50"
                  >
                    {addingId === item.id ? 'Adding...' : 'Add to cart'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default Products