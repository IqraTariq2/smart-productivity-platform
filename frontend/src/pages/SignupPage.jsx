import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function SignupPage() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!firstName || !email || !password) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.' });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: `${firstName} ${lastName}`.trim(),
          email,
          password,
          role: role === 'student' ? 'student' : 'instructor',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: 'error',
          message: data?.message || 'Sign up failed. Please try again.',
        });
        return;
      }

      setStatus({
        type: 'success',
        message: 'Account created successfully. Redirecting to your dashboard...',
      });

      if (data?.user) {
        localStorage.setItem('spp_user', JSON.stringify(data.user));
      }

      const target =
        role === 'student' ? '/student/dashboard' : '/instructor/dashboard';

      setTimeout(() => {
        navigate(target);
      }, 800);
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Something went wrong. Please check your connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center rounded-3xl bg-white p-6 shadow-soft">
      <h1 className="text-xl font-semibold text-slate-900">Create account</h1>
      <p className="mt-1 text-xs text-slate-500">
        Join LearnFlow as a student or instructor.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-4 w-full space-y-3 text-xs"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-slate-700">
              First name
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none ring-primary-100 placeholder:text-slate-400 focus:bg-white focus:ring"
              placeholder="Alex"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold text-slate-700">
              Last name
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none ring-primary-100 placeholder:text-slate-400 focus:bg-white focus:ring"
              placeholder="Johnson"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-slate-700">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none ring-primary-100 placeholder:text-slate-400 focus:bg-white focus:ring"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-slate-700">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none ring-primary-100 placeholder:text-slate-400 focus:bg-white focus:ring"
            placeholder="••••••••"
          />
        </div>
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-slate-700">
            I want to use LearnFlow as
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 outline-none ring-primary-100 focus:bg-white focus:ring"
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-4 py-2 text-xs font-semibold text-white shadow-soft hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Creating account…' : 'Sign up'}
        </button>
      </form>
      {status && (
        <div
          className={`mt-3 w-full rounded-2xl px-3 py-2 text-[11px] ${
            status.type === 'success'
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-rose-50 text-rose-700'
          }`}
        >
          {status.message}
        </div>
      )}
      <p className="mt-4 text-[11px] text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-primary-600">
          Log in
        </Link>
      </p>
    </div>
  );
}

export default SignupPage;

