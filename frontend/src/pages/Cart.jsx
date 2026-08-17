import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadcart } from '../store/reducers/cartSlice'

const Cart = () => {
  const dispatch = useDispatch()
  const carts = useSelector((state) => state.cartReducer.carts)
  const currentUser = useSelector((state) => state.userReducer.currentUser)
  const [loading, setLoading] = useState(true)

  const fetchCart = async () => {
    try {
      const currentUserId = currentUser?.id

      const response = await fetch('http://localhost:3000/cart')

      if (!response.ok) {
        throw new Error('Failed to fetch cart')
      }

      const data = await response.json()
      const userCart = currentUserId
        ? data.filter((item) => String(item.userId) === String(currentUserId))
        : []

      const enrichedCart = await Promise.all(
        userCart.map(async (item) => {
          if (item.image && item.title) {
            return item
          }

          try {
            const productResponse = await fetch(
              `https://fakestoreapi.com/products/${item.productId ?? item.id}`
            )

            if (!productResponse.ok) {
              return {
                ...item,
                title: item.name || 'Product',
                image: '',
              }
            }

            const product = await productResponse.json()
            return {
              ...item,
              title: product.title,
              image: product.image,
            }
          } catch (error) {
            return {
              ...item,
              title: item.name || 'Product',
              image: '',
            }
          }
        })
      )

      dispatch(loadcart(enrichedCart))
    } catch (error) {
      console.error(error)
      dispatch(loadcart([]))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!currentUser) {
      dispatch(loadcart([]))
      setLoading(false)
      return
    }

    fetchCart()
  }, [dispatch, currentUser])

  const updateCartQuantity = async (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      await removeFromCart(itemId)
      return
    }

    try {
      await fetch(`http://localhost:3000/cart/${itemId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ quantity: newQuantity }),
      })

      await fetchCart()
    } catch (error) {
      console.error('Failed to update quantity:', error)
    }
  }

  const removeFromCart = async (itemId) => {
    try {
      await fetch(`http://localhost:3000/cart/${itemId}`, {
        method: 'DELETE',
      })

      await fetchCart()
    } catch (error) {
      console.error('Failed to remove item:', error)
    }
  }

  if (loading) {
    return (
      <div className="py-6 text-sm font-medium text-slate-600">
        Loading cart...
      </div>
    )
  }

  const total = carts.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  )

  return (
    <div className="space-y-4 py-2">
      <h2 className="text-2xl font-bold text-slate-900">
        Cart
      </h2>

      {carts.length === 0 ? (
        <p className="text-sm text-slate-600">
          Cart is empty.
        </p>
      ) : (
        <>
          <div className="space-y-3">
            {carts.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex gap-4">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-24 w-24 object-contain"
                    />
                  )}

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-bold text-slate-900">
                      ${item.price} each
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <div className="flex items-center overflow-hidden rounded-full border border-slate-300">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, Number(item.quantity) - 1)}
                          className="flex h-9 w-9 items-center justify-center text-lg font-bold text-slate-600 hover:bg-slate-100"
                        >
                          −
                        </button>

                        <span className="flex h-9 w-12 items-center justify-center text-sm font-semibold text-slate-900">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, Number(item.quantity) + 1)}
                          className="flex h-9 w-9 items-center justify-center text-lg font-bold text-slate-600 hover:bg-slate-100"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="rounded-full bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>

                    <p className="mt-3 font-semibold text-slate-700">
                      Subtotal: $
                      {(Number(item.price) * Number(item.quantity)).toFixed(2)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-slate-900 px-4 py-3 text-base font-bold text-white">
            Total: ${total.toFixed(2)}
          </div>
        </>
      )}
    </div>
  )
}

export default Cart