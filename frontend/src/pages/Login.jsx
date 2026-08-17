import React from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { asyncloginuser } from '../store/actions/userActions'

const Login = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    try {
      const matchedUser = await dispatch(asyncloginuser(data))

      localStorage.setItem(
        'activeUser',
        JSON.stringify({
          ...matchedUser,
          id: matchedUser.id,
          username: matchedUser.username,
        })
      )

      alert(`Welcome back, ${matchedUser.username}!`)
      navigate(matchedUser.isAdmin ? '/admin' : '/')
    } catch (error) {
      setError('username', {
        type: 'manual',
        message: error.message || 'Invalid username or password',
      })
    }
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-600">Welcome back</p>
          <h2 className="mt-3 text-3xl font-black text-slate-900">Login</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Username</label>
            <input
              type="text"
              {...register('username', {
                required: 'Username is required',
              })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-500 focus:bg-white"
              placeholder="john123"
            />
            {errors.username && <p className="mt-2 text-sm text-red-500">{errors.username.message}</p>}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
            <input
              type="password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-violet-500 focus:bg-white"
              placeholder="••••••••"
            />
            {errors.password && <p className="mt-2 text-sm text-red-500">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-violet-600 hover:text-violet-700">
            Register here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login