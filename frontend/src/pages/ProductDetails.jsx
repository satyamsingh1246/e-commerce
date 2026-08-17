import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const currentUser = useSelector((state) => state.userReducer.currentUser)

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const localResponse = await fetch(`http://localhost:3000/products/${id}`)

        if (localResponse.ok) {
          const localProduct = await localResponse.json()
          setProduct(localProduct)
          return
        }

        const fakeResponse = await fetch(
          `https://fakestoreapi.com/products/${id}`
        )

        if (!fakeResponse.ok) {
          throw new Error('Product not found')
        }

        const data = await fakeResponse.json()
        setProduct(data)
      } catch (error) {
        console.error(error)
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const addToCart = async () => {
    if (!currentUser) {
      alert('Please login first to add items to cart')
      navigate('/login')
      return
    }

    try {
      setAdding(true)

      const response = await fetch(
        'http://localhost:3000/cart'
      )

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
              quantity:
                existingProduct.quantity + quantity,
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
            quantity,
            userId: currentUser.id,
          }),
        })
      }

      navigate('/cart')
    } catch (error) {
      console.error(error)
    } finally {
      setAdding(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-sm font-medium text-slate-600">
          Loading product...
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-slate-900">
          Product not found
        </h2>

        <button
          onClick={() => navigate('/products')}
          className="mt-4 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Products
        </button>
      </div>
    )
  }

  return (
    <div className="py-6">

      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
      >
        ← Back
      </button>

      {/* Main Product Card */}
      <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/50">

        <div className="grid lg:grid-cols-2">

          {/* Product Image */}
          <div className="flex min-h-[450px] items-center justify-center bg-gradient-to-br from-slate-100 via-violet-50 to-sky-100 p-10 lg:min-h-[600px]">
            <div className="flex h-full w-full items-center justify-center rounded-[2rem] bg-white/70 p-10 backdrop-blur-sm">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-[450px] w-full object-contain drop-shadow-2xl transition duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">

            {/* Category */}
            <span className="w-fit rounded-full bg-violet-100 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-violet-700">
              {product.category}
            </span>

            {/* Title */}
            <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5">
                <span className="text-amber-500">★</span>
                <span className="text-sm font-bold text-slate-900">
                  {product.rating?.rate || '4.9'}
                </span>
              </div>

              <span className="text-sm text-slate-500">
                {product.rating?.count || '120'} reviews
              </span>
            </div>

            {/* Price */}
            <div className="mt-7 flex items-end gap-3">
              <span className="text-4xl font-black text-slate-900">
                ${product.price}
              </span>

              <span className="mb-1 text-sm font-semibold text-slate-400 line-through">
                ${(product.price * 1.2).toFixed(2)}
              </span>

              <span className="mb-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
                20% OFF
              </span>
            </div>

            {/* Description */}
            <div className="mt-7">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Description
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {product.description}
              </p>
            </div>

            {/* Divider */}
            <div className="my-7 h-px bg-slate-200" />

            {/* Quantity */}
            <div>
              <p className="mb-3 text-sm font-bold text-slate-900">
                Quantity
              </p>

              <div className="flex w-fit items-center overflow-hidden rounded-full border border-slate-300">

                <button
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  className="flex h-10 w-10 items-center justify-center text-lg font-bold text-slate-600 transition hover:bg-slate-100"
                >
                  −
                </button>

                <span className="flex h-10 w-12 items-center justify-center border-x border-slate-300 text-sm font-bold text-slate-900">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((q) => q + 1)
                  }
                  className="flex h-10 w-10 items-center justify-center text-lg font-bold text-slate-600 transition hover:bg-slate-100"
                >
                  +
                </button>

              </div>
            </div>

            {/* Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

              <button
                onClick={addToCart}
                disabled={adding}
                className="flex-1 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {adding
                  ? 'Adding...'
                  : `Add to Cart • $${(
                      product.price * quantity
                    ).toFixed(2)}`}
              </button>

              <button
                onClick={() => navigate('/products')}
                className="rounded-full border border-slate-300 px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
              >
                Continue Shopping
              </button>

            </div>

            {/* Features */}
            <div className="mt-8 grid grid-cols-3 gap-3">

              <div className="rounded-2xl bg-slate-50 p-3 text-center">
                <div className="text-lg">🚚</div>
                <p className="mt-1 text-[11px] font-semibold text-slate-600">
                  Fast Delivery
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3 text-center">
                <div className="text-lg">🔒</div>
                <p className="mt-1 text-[11px] font-semibold text-slate-600">
                  Secure Payment
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-3 text-center">
                <div className="text-lg">↩️</div>
                <p className="mt-1 text-[11px] font-semibold text-slate-600">
                  Easy Returns
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductDetails