import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const UpdateUser = () => {
  const navigate = useNavigate()
  const currentUser = useSelector((state) => state.userReducer.currentUser)

  if (!currentUser) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-800">
        <h2 className="text-2xl font-bold">Please login</h2>
        <p className="mt-2">Update profile only after login.</p>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <h2 className="text-3xl font-black text-slate-900">Update User</h2>

      <div className="mt-6 space-y-4">
        <input
          defaultValue={currentUser.username}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
        />
        <input
          defaultValue={currentUser.email}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
        />
        <button className="rounded-full bg-violet-600 px-5 py-3 text-sm font-bold text-white">
          Save Changes
        </button>
      </div>
    </div>
  )
}

export default UpdateUser
