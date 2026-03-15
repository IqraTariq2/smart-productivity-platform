function InstructorDashboardPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">
            Instructor overview
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Track your course performance, revenue, and student engagement at a
            glance.
          </p>
        </div>
        <button className="inline-flex items-center rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-4 py-2 text-xs font-semibold text-white shadow-soft hover:brightness-105">
          Create new course
        </button>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-4 shadow-soft/40">
          <p className="text-xs font-semibold text-slate-500">
            Active students
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">1,248</p>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-soft/40">
          <p className="text-xs font-semibold text-slate-500">
            Monthly revenue
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">$4,320</p>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-soft/40">
          <p className="text-xs font-semibold text-slate-500">Avg. rating</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">4.8 ★</p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.4fr,1fr]">
        <div className="rounded-3xl bg-white p-4 shadow-soft">
          <h2 className="mb-3 text-sm font-semibold text-slate-900">
            Course performance
          </h2>
          <div className="space-y-3 text-xs text-slate-700">
            {['React Bootcamp', 'Deep Work Mastery', 'Design Systems'].map(
              (title, idx) => (
                <div
                  key={title}
                  className="flex items-center justify-between rounded-2xl bg-slate-50/80 px-3 py-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {title}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {idx === 0 ? '960 students' : idx === 1 ? '182' : '106'} •{' '}
                      4.{idx + 6} ★
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-emerald-600">
                    +{(idx + 1) * 12}%
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
        <div className="rounded-3xl bg-white p-4 shadow-soft">
          <h2 className="mb-3 text-sm font-semibold text-slate-900">
            Payouts
          </h2>
          <div className="space-y-2 text-xs text-slate-600">
            <div className="flex items-center justify-between rounded-2xl bg-slate-50/80 px-3 py-2">
              <p>Next payout</p>
              <p className="font-semibold text-slate-900">$1,240 · Mar 30</p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-slate-50/80 px-3 py-2">
              <p>Available balance</p>
              <p className="font-semibold text-slate-900">$820</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default InstructorDashboardPage;

