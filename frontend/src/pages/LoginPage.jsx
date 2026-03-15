import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!email || !password) {
      setStatus({ type: 'error', message: 'Please enter email and password.' });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: 'error',
          message: data?.message || 'Login failed. Please check your details.',
        });
        return;
      }

      setStatus({
        type: 'success',
        message: 'Logged in successfully. Redirecting to your dashboard...',
      });

      if (data?.token) {
        localStorage.setItem('spp_token', data.token);
      }
      if (data?.user) {
        localStorage.setItem('spp_user', JSON.stringify(data.user));
      }

      const role = data?.user?.role || 'member';
      const target =
        role === 'instructor' || role === 'admin'
          ? '/instructor/dashboard'
          : '/student/dashboard';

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
      <h1 className="text-xl font-semibold text-slate-900">Welcome back</h1>
      <p className="mt-1 text-xs text-slate-500">
        Log in to continue your learning journey.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-4 w-full space-y-3 text-xs"
      >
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
        <button
          type="submit"
          disabled={loading}
          className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-4 py-2 text-xs font-semibold text-white shadow-soft hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Signing you in…' : 'Log in'}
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
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="font-semibold text-primary-600">
          Sign up
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;

