import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { asynclogoutuser } from '../store/actions/userActions'

const Nav = ({ theme, setTheme }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const currentUser = useSelector((state) => state.userReducer.currentUser)
  const isLoggedIn = Boolean(currentUser)
  const isAdmin = currentUser?.isAdmin

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'Cart', to: '/cart' },
    ...(isAdmin
      ? [
          { label: 'Create Product', to: '/admin/create-product' },
          { label: 'Your Products', to: '/admin/update-product' },
        ]
      : []),
  ]

  const handleLogout = async () => {
    const confirmed = window.confirm('Are you sure you want to logout?')
    if (confirmed) {
      await dispatch(asynclogoutuser())
      navigate('/')
    }
  }

  const shell =
    theme === 'dark'
      ? 'border-slate-800 bg-slate-950/80 text-slate-100'
      : 'border-slate-200 bg-white/80 text-slate-900'

  const linkClass =
    theme === 'dark' ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'

  const buttonClass =
    theme === 'dark'
      ? 'border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800'
      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-xl ${shell}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-indigo-500 text-lg font-black text-white shadow-lg shadow-violet-500/30">
            E
          </div>
          <div>
            <div className="text-lg font-extrabold tracking-tight">E-Shop</div>
            <div className="text-[10px] font-medium uppercase tracking-[0.24em] text-violet-400">Market</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive
                    ? 'text-violet-500'
                    : linkClass
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            className={`rounded-full border px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] ${buttonClass}`}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>

          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="rounded-full border border-violet-200 bg-violet-500/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-400"
                >
                  Admin
                </Link>
              )}

              {!isAdmin && (
                <Link
                  to="/profile"
                  className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${buttonClass}`}
                >
                  Profile
                </Link>
              )}

              <span className="text-sm font-semibold text-violet-500">Hi, {currentUser?.username}</span>
              <button
                onClick={handleLogout}
                className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${buttonClass}`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:brightness-110"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Nav