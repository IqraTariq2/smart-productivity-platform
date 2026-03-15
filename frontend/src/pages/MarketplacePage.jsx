import CourseCard from '../ui/CourseCard';

const mockCourses = Array.from({ length: 9 }).map((_, i) => ({
  id: String(i + 1),
  title:
    i % 3 === 0
      ? 'Complete JavaScript & React Developer'
      : i % 3 === 1
        ? 'Deep Work & Focus Mastery'
        : 'UX Design for Web Applications',
  instructor: i % 2 === 0 ? 'Alex Carter' : 'Taylor Smith',
  rating: 4.5 + (i % 3) * 0.1,
  reviews: 300 + i * 57,
  price: 29.99 + i * 3,
  level: i % 3 === 0 ? 'Beginner' : i % 3 === 1 ? 'Intermediate' : 'Advanced',
}));

function MarketplacePage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <header className="flex flex-col gap-3 rounded-3xl bg-gradient-to-r from-primary-50 via-white to-accent-50 p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">
            Course marketplace
          </h1>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            Browse curated courses from expert instructors across development,
            design, productivity, and more.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button className="rounded-full bg-white px-3 py-1 font-medium text-slate-700 shadow-sm hover:bg-slate-50">
            All levels
          </button>
          <button className="rounded-full bg-white px-3 py-1 font-medium text-slate-700 shadow-sm hover:bg-slate-50">
            Development
          </button>
          <button className="rounded-full bg-white px-3 py-1 font-medium text-slate-700 shadow-sm hover:bg-slate-50">
            Design
          </button>
          <button className="rounded-full bg-white px-3 py-1 font-medium text-slate-700 shadow-sm hover:bg-slate-50">
            Productivity
          </button>
        </div>
      </header>

      <div className="flex flex-col gap-4 md:flex-row">
        <aside className="w-full rounded-2xl bg-white p-4 shadow-soft/40 md:w-64">
          <h2 className="text-sm font-semibold text-slate-800">Filters</h2>
          <div className="mt-3 space-y-3 text-xs text-slate-600">
            <div>
              <p className="mb-1 font-semibold text-slate-700">Level</p>
              <div className="space-y-1">
                {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                  <label key={lvl} className="flex items-center gap-2">
                    <input type="checkbox" className="h-3 w-3 rounded" />
                    {lvl}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1 font-semibold text-slate-700">Price</p>
              <div className="space-y-1">
                {['Free', 'Paid < $50', '$50 - $100', '$100+'].map((p) => (
                  <label key={p} className="flex items-center gap-2">
                    <input type="checkbox" className="h-3 w-3 rounded" />
                    {p}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <section className="flex-1">
          <div className="mb-3 flex flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              Showing <span className="font-semibold text-slate-800">9</span>{' '}
              curated courses
            </p>
            <div className="flex items-center gap-2">
              <span>Sort by</span>
              <select className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
                <option>Best match</option>
                <option>Highest rated</option>
                <option>Newest</option>
                <option>Price: low to high</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default MarketplacePage;

