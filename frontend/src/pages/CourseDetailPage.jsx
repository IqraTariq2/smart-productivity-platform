import { Link, useParams } from 'react-router-dom';

function CourseDetailPage() {
  const { courseId } = useParams();

  const course = {
    id: courseId,
    title: 'Modern React & TypeScript Bootcamp',
    subtitle:
      'Build professional-grade React apps with confident TypeScript and production tools.',
    instructor: 'Alex Johnson',
    rating: 4.8,
    reviews: 1243,
    students: 3200,
    level: 'Intermediate',
    language: 'English',
    lastUpdated: 'March 2026',
    price: 59.99,
  };

  const curriculum = [
    {
      title: 'Getting Started',
      lessons: [
        'Welcome & setup',
        'Project tour',
        'First React component',
        'Understanding JSX',
      ],
    },
    {
      title: 'Real-World React Patterns',
      lessons: [
        'Component composition',
        'State management patterns',
        'Handling async data',
        'Building reusable UI',
      ],
    },
  ];

  const reviews = [
    {
      name: 'Emily R.',
      rating: 5,
      text: 'The layout is beautiful and the lessons are structured in a way that keeps me focused.',
    },
    {
      name: 'Michael B.',
      rating: 4.5,
      text: 'Very polished experience. The progress tracking and player feel like a top-tier platform.',
    },
  ];

  return (
    <div className="flex w-full flex-col gap-8 lg:flex-row">
      <main className="flex-1 space-y-8">
        <section className="rounded-3xl bg-white p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-500">
            Course
          </p>
          <h1 className="mt-2 text-xl font-semibold text-slate-900 sm:text-2xl">
            {course.title}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{course.subtitle}</p>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span>
              <span className="font-semibold text-amber-500">
                {course.rating.toFixed(1)} ★
              </span>{' '}
              ({course.reviews.toLocaleString()} ratings)
            </span>
            <span>{course.students.toLocaleString()} students</span>
            <span>Level: {course.level}</span>
            <span>Language: {course.language}</span>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-soft">
          <h2 className="text-sm font-semibold text-slate-900">
            What you&apos;ll learn
          </h2>
          <div className="mt-3 grid gap-3 text-xs text-slate-600 sm:grid-cols-2">
            {[
              'Confidently build and deploy modern React apps',
              'Use TypeScript to make your code safer and easier to refactor',
              'Structure large applications with clear, reusable components',
              'Understand real-world patterns you can use at work',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-soft">
          <h2 className="text-sm font-semibold text-slate-900">Curriculum</h2>
          <div className="mt-3 space-y-3 text-xs text-slate-700">
            {curriculum.map((section) => (
              <details
                key={section.title}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/60"
                open
              >
                <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-slate-900">
                  {section.title}
                </summary>
                <ul className="border-t border-slate-100 bg-white">
                  {section.lessons.map((lesson) => (
                    <li
                      key={lesson}
                      className="flex items-center justify-between px-4 py-2"
                    >
                      <span>{lesson}</span>
                      <span className="text-[11px] text-slate-400">
                        8 min
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-soft">
          <h2 className="text-sm font-semibold text-slate-900">Reviews</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="rounded-2xl bg-slate-50/80 p-3 text-xs text-slate-600"
              >
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-semibold text-slate-800">{review.name}</p>
                  <p className="text-amber-500">★ {review.rating}</p>
                </div>
                <p>{review.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <aside className="w-full space-y-4 lg:w-80">
        <div className="overflow-hidden rounded-3xl bg-white shadow-soft">
          <div className="aspect-video w-full bg-gradient-to-tr from-primary-100 via-white to-accent-100" />
          <div className="space-y-4 px-5 pb-5 pt-4 text-sm">
            <p className="text-2xl font-semibold text-slate-900">
              ${course.price}
            </p>
            <Link
              to={`/learn/${course.id}`}
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-4 py-2.5 text-sm font-semibold text-white shadow-soft hover:brightness-105"
            >
              Enroll now
            </Link>
            <button className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-primary-200">
              Add to wishlist
            </button>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>• 10+ hours on-demand video</li>
              <li>• Downloadable resources</li>
              <li>• Certificate of completion</li>
              <li>• Full lifetime access</li>
            </ul>
          </div>
        </div>

        <div className="rounded-3xl bg-slate-900 p-4 text-xs text-slate-100">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-200">
            Instructor
          </p>
          <p className="mt-2 text-sm font-semibold">{course.instructor}</p>
          <p className="mt-1 text-slate-300">
            Senior engineer & instructor with a focus on calm productivity and
            real-world projects.
          </p>
        </div>
      </aside>
    </div>
  );
}

export default CourseDetailPage;

