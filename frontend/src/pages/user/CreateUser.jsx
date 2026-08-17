const CreateUser = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <h2 className="text-3xl font-black text-slate-900">Create User</h2>
      <p className="mt-3 text-slate-600">User creation form.</p>

      <div className="mt-6 space-y-4">
        <input placeholder="Username" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" />
        <input placeholder="Email" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3" />
        <button className="rounded-full bg-violet-600 px-5 py-3 text-sm font-bold text-white">
          Create User
        </button>
      </div>
    </div>
  )
}

export default CreateUser
