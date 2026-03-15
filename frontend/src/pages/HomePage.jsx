import { Link } from 'react-router-dom';

const mockCourses = [
  {
    id: '1',
    title: 'Modern React & TypeScript Bootcamp',
    instructor: 'Alex Johnson',
    rating: 4.8,
    reviews: 1243,
    price: 59.99,
    badge: 'Bestseller',
    imageUrl:
      'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '2',
    title: 'Productive Developers: Deep Work in Practice',
    instructor: 'Sarah Lee',
    rating: 4.9,
    reviews: 879,
    price: 39.99,
    badge: 'New',
    imageUrl:
      'https://images.pexels.com/photos/4974914/pexels-photo-4974914.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '3',
    title: 'Design Systems for Modern Web Apps',
    instructor: 'Jordan Wright',
    rating: 4.7,
    reviews: 542,
    price: 44.99,
    badge: 'Featured',
    imageUrl:
      'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

function HomePage() {
  return (
    <div className="flex w-full flex-col gap-12">
      {/* Hero */}
      <section className="grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 ring-1 ring-primary-100">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Learn anything, anywhere, anytime
          </div>
          <h1 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Your bright space for{' '}
            <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
              premium online learning
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm text-slate-600 sm:text-base">
            Join thousands of learners building new skills with expert-led
            courses, interactive lessons, and beautiful learning experiences.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              to="/courses"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-6 py-2.5 text-sm font-semibold text-white shadow-soft hover:brightness-105"
            >
              Browse courses
            </Link>
            <Link
              to="/instructor/dashboard"
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:border-primary-200 hover:text-primary-700"
            >
              Become an instructor
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-slate-500 sm:text-sm">
            <div>
              <p className="font-semibold text-slate-800">3k+</p>
              <p>Learners worldwide</p>
            </div>
            <div>
              <p className="font-semibold text-slate-800">120+</p>
              <p>Expert instructors</p>
            </div>
            <div>
              <p className="font-semibold text-slate-800">10k+</p>
              <p>Hours of content</p>
            </div>
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative">
          <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-primary-100 via-accent-100 to-white opacity-70 blur-3xl" />
          <div className="relative rounded-3xl bg-white p-4 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary-500">
                  Live progress
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  Full-Stack Learning Path
                </p>
              </div>
              <div className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                62% complete
              </div>
            </div>
            <div className="mb-6 h-1.5 w-full rounded-full bg-slate-100">
              <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {mockCourses.map((course) => (
                <Link
                  key={course.id}
                  to={`/courses/${course.id}`}
                  className="group flex flex-col rounded-2xl bg-slate-50/70 p-3 text-left transition hover:-translate-y-1 hover:bg-white hover:shadow-soft"
                >
                  <div className="mb-3 aspect-video w-full overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src={course.imageUrl}
                      alt={course.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <p className="line-clamp-2 text-xs font-semibold text-slate-800">
                    {course.title}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {course.instructor}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-amber-500">
                      ★ {course.rating.toFixed(1)}
                    </span>
                    <span className="text-slate-400">
                      {course.reviews.toLocaleString()} reviews
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    ${course.price}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Explore categories
          </h2>
          <button className="text-xs font-semibold text-primary-600 hover:text-primary-700">
            View all
          </button>
        </div>
        <div className="grid gap-3 text-sm sm:grid-cols-3 lg:grid-cols-4">
          {[
            'Development',
            'Design',
            'Productivity',
            'Marketing',
            'Data & AI',
            'Business',
            'Photography',
            'Personal growth',
          ].map((cat) => (
            <button
              key={cat}
              className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-left shadow-soft/40 transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <span className="font-medium text-slate-800">{cat}</span>
              <span className="text-[11px] text-slate-400">120+ courses</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured courses */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Featured courses
          </h2>
          <Link
            to="/courses"
            className="text-xs font-semibold text-primary-600 hover:text-primary-700"
          >
            Browse marketplace
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mockCourses.map((course) => (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-soft/50 transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                <img
                  src={course.imageUrl}
                  alt={course.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                {course.badge && (
                  <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-amber-100/90 px-2 py-0.5 text-[10px] font-semibold text-amber-700 shadow-sm">
                    {course.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
                <p className="line-clamp-2 text-sm font-semibold text-slate-900">
                  {course.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {course.instructor}
                </p>
                <div className="mt-2 flex items-center gap-2 text-[11px]">
                  <span className="font-semibold text-amber-500">
                    {course.rating.toFixed(1)}
                  </span>
                  <span className="text-slate-400">
                    ({course.reviews.toLocaleString()})
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-base font-semibold text-slate-900">
                    ${course.price}
                  </p>
                  <p className="text-[11px] text-emerald-600">Bestseller</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials / CTA */}
      <section className="grid gap-6 rounded-3xl bg-gradient-to-r from-primary-50 via-white to-accent-50 p-6 shadow-soft sm:grid-cols-[1.2fr,1fr] sm:p-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-500">
            Loved by learners
          </p>
          <h2 className="mt-3 text-xl font-semibold text-slate-900 sm:text-2xl">
            “This platform made learning feel calm, focused, and actually fun.”
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Thoughtfully designed lessons, clear progress tracking, and a clean
            interface help you stay in the flow without distractions.
          </p>
          <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary-400 to-primary-600" />
            <div>
              <p className="font-semibold text-slate-800">Emily Carter</p>
              <p>Product designer & learner</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-white/80 p-4 shadow-soft">
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Ready to start learning?
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              Create your free account in seconds.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/signup"
              className="inline-flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-4 py-2 text-sm font-semibold text-white shadow-soft hover:brightness-105"
            >
              Get started
            </Link>
            <Link
              to="/courses"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-primary-200"
            >
              Explore courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;

