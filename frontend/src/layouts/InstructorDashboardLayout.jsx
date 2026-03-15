import { Outlet, NavLink } from 'react-router-dom';
import Navbar from '../ui/Navbar';

function InstructorDashboardLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/50">
      <Navbar minimal />
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 pb-10 pt-24 sm:px-6 lg:px-8">
        <aside className="hidden w-64 flex-shrink-0 rounded-2xl bg-white p-4 shadow-soft md:block">
          <h2 className="mb-4 text-sm font-semibold text-slate-500">
            Instructor Panel
          </h2>
          <nav className="space-y-1 text-sm font-medium">
            <NavLink
              to="/instructor/dashboard"
              className={({ isActive }) =>
                [
                  'flex items-center gap-2 rounded-xl px-3 py-2 transition',
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-50',
                ].join(' ')
              }
            >
              Overview
            </NavLink>
          </nav>
        </aside>
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default InstructorDashboardLayout;

