import { Link, NavLink, useLocation } from 'react-router-dom';

function Navbar({ minimal = false }) {
  const location = useLocation();

  const isOnAuth =
    location.pathname.startsWith('/login') ||
    location.pathname.startsWith('/signup');

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary-500 to-accent-500 shadow-soft">
            <span className="text-lg font-semibold text-white">Λ</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-slate-900">
              LearnFlow
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              Online Learning
            </span>
          </div>
        </Link>

        {!minimal && (
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                isActive
                  ? 'text-primary-600'
                  : 'hover:text-slate-900 transition-colors'
              }
            >
              Courses
            </NavLink>
            <NavLink
              to="/student/dashboard"
              className={({ isActive }) =>
                isActive
                  ? 'text-primary-600'
                  : 'hover:text-slate-900 transition-colors'
              }
            >
              My Learning
            </NavLink>
            <NavLink
              to="/instructor/dashboard"
              className={({ isActive }) =>
                isActive
                  ? 'text-primary-600'
                  : 'hover:text-slate-900 transition-colors'
              }
            >
              Teach
            </NavLink>
          </nav>
        )}

        <div className="flex items-center gap-3">
          {!isOnAuth && (
            <>
              <Link
                to="/login"
                className="hidden rounded-full px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 md:inline-flex"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-4 py-1.5 text-sm font-semibold text-white shadow-soft hover:brightness-105"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;

