import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const ProfileUser = () => {
  const navigate = useNavigate()
  const currentUser = useSelector((state) => state.userReducer.currentUser)

  if (!currentUser) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-800">
        <h2 className="text-2xl font-bold">Please login</h2>
        <p className="mt-2">User profile is available only after login.</p>
        <button
          onClick={() => navigate('/login')}
          className="mt-4 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Go to login
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-900/40">
      <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">My Profile</h2>

      <div className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-5 dark:bg-slate-800">
        <p className="dark:text-slate-200"><span className="font-semibold">Username:</span> {currentUser.username}</p>
        <p className="dark:text-slate-200"><span className="font-semibold">Email:</span> {currentUser.email}</p>
        <p className="dark:text-slate-200"><span className="font-semibold">Role:</span> {currentUser.isAdmin ? 'Admin' : 'User'}</p>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => navigate('/user/update')}
          className="rounded-full bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-700"
        >
          Update Profile
        </button>
        {currentUser.isAdmin && (
          <button
            onClick={() => navigate('/admin/create-product')}
            className="rounded-full bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
          >
            Create Product
          </button>
        )}
      </div>
    </div>
  )
}

export default ProfileUser
