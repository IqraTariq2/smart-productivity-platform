function ProfilePage() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 rounded-3xl bg-white p-6 shadow-soft">
      <header>
        <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">
          Profile
        </h1>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Manage your personal information and learning preferences.
        </p>
      </header>
      <form className="grid gap-4 text-xs sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-[11px] font-semibold text-slate-700">
            Display name
          </label>
          <input
            type="text"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none ring-primary-100 placeholder:text-slate-400 focus:bg-white focus:ring"
            placeholder="Alex Johnson"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-slate-700">
            Email
          </label>
          <input
            type="email"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none ring-primary-100 placeholder:text-slate-400 focus:bg-white focus:ring"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-slate-700">
            Role
          </label>
          <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none ring-primary-100 focus:bg-white focus:ring">
            <option>Student</option>
            <option>Instructor</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-[11px] font-semibold text-slate-700">
            Bio
          </label>
          <textarea
            rows={3}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none ring-primary-100 placeholder:text-slate-400 focus:bg-white focus:ring"
            placeholder="Tell students a bit about you..."
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="inline-flex rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-5 py-2 text-xs font-semibold text-white shadow-soft hover:brightness-105"
          >
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProfilePage;

