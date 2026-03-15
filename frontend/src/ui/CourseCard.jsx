import { Link } from 'react-router-dom';

function CourseCard({ course }) {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-soft/50 transition hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-video w-full bg-gradient-to-tr from-primary-100 via-white to-accent-100" />
      <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
        <p className="line-clamp-2 text-sm font-semibold text-slate-900">
          {course.title}
        </p>
        <p className="mt-1 text-xs text-slate-500">{course.instructor}</p>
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
          <p className="text-[11px] text-slate-400">{course.level}</p>
        </div>
      </div>
    </Link>
  );
}

export default CourseCard;

