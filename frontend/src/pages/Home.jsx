import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { asyncgetproducts } from '../store/actions/productActions'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isDark = document.documentElement.classList.contains('dark')

  const products = useSelector(
    (state) => state.productReducer.products
  )

  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [addingId, setAddingId] = useState(null)
  const [quantities, setQuantities] = useState({})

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

  // Random products
  const randomProducts = useMemo(() => {
    if (!products.length) return []

    return [...products]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5)
  }, [products])

  // Auto slide
  useEffect(() => {
    if (!randomProducts.length) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        (prev + 1) % randomProducts.length
      )
    }, 2500)

    return () => clearInterval(interval)
  }, [randomProducts.length])

  const updateQuantity = (productId, change) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + change),
    }))
  }

  const currentUser = useSelector((state) => state.userReducer.currentUser)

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

      if (!response.ok) {
        throw new Error('Failed to fetch cart')
      }

      const cart = await response.json()

      const existingProduct = cart.find(
        (item) =>
          String(item.productId) === String(product.id) &&
          String(item.userId) === String(currentUser.id)
      )

      if (existingProduct) {
        await fetch(
          `http://localhost:3000/cart/${existingProduct.id}`,
          {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              quantity: existingProduct.quantity + qty,
            }),
          }
        )
      } else {
        await fetch('http://localhost:3000/cart', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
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

  const featuredProduct =
    randomProducts[currentIndex]

  return (
    <div className="space-y-10 py-6">

      <section
        className={
          isDark
            ? 'floating-card overflow-hidden rounded-[2rem] border border-slate-700 bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-900 p-8 text-white shadow-[0_30px_80px_rgba(76,29,149,0.45)] sm:p-10 lg:p-14'
            : 'floating-card overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-br from-slate-950 via-violet-900 to-indigo-700 p-8 text-white shadow-[0_30px_80px_rgba(76,29,149,0.35)] sm:p-10 lg:p-14'
        }
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">

          <div>
            <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-100">
              Fresh arrivals
            </p>

            <h1 className="max-w-xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Upgrade your everyday essentials.
            </h1>

            <p className="mt-5 max-w-lg text-base text-slate-200 sm:text-lg">
              Discover premium tech, lifestyle upgrades, and trending finds designed to make life smoother and smarter.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/products')}
                className={
                  isDark
                    ? 'rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-500'
                    : 'rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100'
                }
              >
                Shop now
              </button>

              <button
                onClick={() => navigate('/products')}
                className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore deals
              </button>
            </div>
          </div>

          <div className="relative flex h-[380px] items-center justify-center overflow-hidden">
            {loading ? (
              <p className="text-slate-200">Loading...</p>
            ) : featuredProduct ? (
              <div
                key={featuredProduct.id}
                className="w-full max-w-sm animate-[slideIn_0.6s_ease-out]"
              >
                <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                  <div className="flex h-52 items-center justify-center rounded-[1.5rem] bg-white p-5">
                    <img
                      src={featuredProduct.image}
                      alt={featuredProduct.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="mt-5">
                    <p className="text-xs uppercase tracking-[0.28em] text-violet-200">
                      Featured product
                    </p>

                    <h2 className="mt-2 line-clamp-2 text-2xl font-black text-white">
                      {featuredProduct.title}
                    </h2>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-2xl font-extrabold text-white">
                        ${featuredProduct.price}
                      </span>

                      <button
                        onClick={() => navigate(`/products/${featuredProduct.id}`)}
                        className={
                          isDark
                            ? 'rounded-full bg-violet-600 px-4 py-2 text-sm font-bold text-white hover:bg-violet-500'
                            : 'rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:bg-slate-100'
                        }
                      >
                        View
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {randomProducts.map((product, index) => (
            <button
              key={product.id}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className={isDark ? 'text-2xl font-bold text-slate-100' : 'text-2xl font-bold text-slate-900'}>
              Trending products
            </h2>

            <p className={isDark ? 'text-sm text-slate-400' : 'text-sm text-slate-500'}>
              Handpicked products for you
            </p>
          </div>

          <button
            onClick={() => navigate('/products')}
            className={isDark ? 'text-sm font-bold text-violet-400 hover:text-violet-300' : 'text-sm font-bold text-violet-600 hover:text-violet-800'}
          >
            View all →
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {randomProducts.slice(0, 3).map((product) => (
            <article
              key={product.id}
              onClick={() => navigate(`/products/${product.id}`)}
              className={
                isDark
                  ? 'product-card cursor-pointer rounded-[1.75rem] border border-slate-700 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_55px_rgba(76,29,149,0.22)]'
                  : 'product-card cursor-pointer rounded-[1.75rem] border border-violet-100 bg-white/80 p-5 shadow-[0_15px_40px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_55px_rgba(76,29,149,0.15)]'
              }
            >
              <div className={isDark ? 'mb-4 flex h-48 items-center justify-center rounded-[1.5rem] bg-slate-900/80 p-4' : 'mb-4 flex h-48 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-slate-100 via-violet-100 to-sky-100 p-4'}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-contain transition duration-300 hover:scale-110"
                />
              </div>

              <span className={isDark ? 'rounded-full bg-violet-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300' : 'rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-700'}>
                Popular
              </span>

              <h3 className={isDark ? 'mt-4 line-clamp-2 text-lg font-bold text-slate-100' : 'mt-4 line-clamp-2 text-lg font-bold text-slate-900'}>
                {product.title}
              </h3>

              <div className="mt-4 flex items-center justify-between gap-2">
                <span className={isDark ? 'text-2xl font-extrabold text-white' : 'text-2xl font-extrabold text-slate-900'}>
                  ${product.price}
                </span>

                <div className="flex items-center gap-2">
                  <div className={isDark ? 'flex items-center overflow-hidden rounded-full border border-slate-600 bg-slate-900' : 'flex items-center overflow-hidden rounded-full border border-slate-300 bg-white'}>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        updateQuantity(product.id, -1)
                      }}
                      className={isDark ? 'flex h-8 w-8 items-center justify-center text-lg font-bold text-slate-200 hover:bg-slate-700' : 'flex h-8 w-8 items-center justify-center text-lg font-bold text-slate-600 hover:bg-slate-100'}
                    >
                      −
                    </button>

                    <span className={isDark ? 'flex h-8 w-9 items-center justify-center text-xs font-semibold text-slate-100' : 'flex h-8 w-9 items-center justify-center text-xs font-semibold text-slate-900'}>
                      {quantities[product.id] || 1}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        updateQuantity(product.id, 1)
                      }}
                      className={isDark ? 'flex h-8 w-8 items-center justify-center text-lg font-bold text-slate-200 hover:bg-slate-700' : 'flex h-8 w-8 items-center justify-center text-lg font-bold text-slate-600 hover:bg-slate-100'}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={addingId === product.id}
                    onClick={(e) => {
                      e.stopPropagation()
                      addToCart(product)
                    }}
                    className={isDark ? 'rounded-full bg-violet-600 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50' : 'rounded-full bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50'}
                  >
                    {addingId === product.id ? 'Adding...' : 'Add'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home