function StudentDashboardPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">
            Welcome back, Alex
          </h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Pick up where you left off and keep your streak going.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="rounded-2xl bg-white px-3 py-2 text-right shadow-soft/40">
            <p className="text-[11px] font-semibold text-slate-500">
              Learning streak
            </p>
            <p className="text-base font-semibold text-primary-600">7 days</p>
          </div>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-4 shadow-soft/40">
          <p className="text-xs font-semibold text-slate-500">
            Courses in progress
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">3</p>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-soft/40">
          <p className="text-xs font-semibold text-slate-500">
            Lessons completed
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">42</p>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-soft/40">
          <p className="text-xs font-semibold text-slate-500">
            Certificates earned
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">2</p>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-4 shadow-soft">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">
            Continue learning
          </h2>
          <button className="text-xs font-semibold text-primary-600">
            View all
          </button>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {['React Bootcamp', 'Deep Work Mastery', 'Design Systems'].map(
            (title, idx) => (
              <div
                key={title}
                className="rounded-2xl bg-slate-50/80 p-3 text-xs text-slate-700"
              >
                <p className="text-sm font-semibold text-slate-900">
                  {title}
                </p>
                <p className="mt-1 text-slate-500">
                  {idx === 0 ? '62%' : idx === 1 ? '34%' : '12%'} complete
                </p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                    style={{
                      width: idx === 0 ? '62%' : idx === 1 ? '34%' : '12%',
                    }}
                  />
                </div>
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}

export default StudentDashboardPage;

