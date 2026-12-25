import { useState, type FormEvent } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth, type UserProfile, type UserRole } from '../context/AuthContext';

import { login, getMe } from '../api/auth';
import { ApiError } from '../api/client';

const ROLE_DASHBOARD_MAP: Record<string, stri```tsx
import { useState, type FormEvent } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth, type UserProfile, type UserRole } from '../context/AuthContext';

import { login, getMe } from '../api/auth';
import { ApiError } from '../api/client';

const ROLE_DASHBOARD_MAP: Record<string, string> = {
  'Administrator': '/admin/dashboard',
  'Branch Manager': '/branch-manager/dashboard',
  'Doctor': '/doctor/dashboard',
  'Receptionist': '/receptionist/dashboard',
};

const DEMO_ACCOUNTS = [
  {
    role: 'Administrator',
    username: 'admin1',
    password: 'medsync1',
  },
  {
    role: 'Doctor',
    username: 'doctor1',
    password: 'medsync1',
  },
  {
    role: 'Receptionist',
    username: 'receptionist1',
    password: 'medsync1',
  },
  {
    role: 'Branch Manager',
    username: 'manager1',
    password: 'medsync1',
  },
] as const;

export const Login = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleDemoLogin = (
    account: (typeof DEMO_ACCOUNTS)[number]
  ) => {
    setEmail(account.username);
    setPassword(account.password);
    setError('');
    setShowPassword(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login({ username: email, password });

      const userData = await getMe();

      const userProfile: UserProfile = {
        id: userData.user_id,
        username: userData.username,
        firstName: userData.first_name || '',
        lastName: userData.last_name || '',
        role: userData.role as UserRole,
        roleTitle: `${userData.role} Portal`,
        branchId: userData.branch_id ?? undefined,
        branchName:
          userData.branch_name ||
          (userData.branch_id
            ? `Branch #${userData.branch_id}`
            : 'Central Branch'),
        mustChangePassword: Boolean(userData.must_change_password),
      };

      setUser(userProfile);

      const role = userData.role;
      const targetPath =
        ROLE_DASHBOARD_MAP[role] || '/receptionist/dashboard';

      navigate(targetPath, { replace: true });
    } catch (loginError) {
      const message =
        loginError instanceof ApiError && loginError.status >= 500
          ? 'The login service is temporarily unavailable. Please try again shortly.'
          : loginError instanceof TypeError
          ? 'Unable to connect to the login service. Please try again shortly.'
          : loginError instanceof Error
          ? loginError.message
          : 'Unable to connect to the server. Please try again later.';

      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#007bb9] px-6 py-10 text-[#0F172A] antialiased">

      {/* Background decorations */}
      <div className="absolute -left-40 -top-32 h-[520px] w-[520px] rounded-full bg-[#006194]" />
      <div className="absolute -bottom-80 -right-32 h-[640px] w-[640px] rounded-full bg-[#0F172A] opacity-90" />
      <div className="absolute bottom-[-140px] left-[20%] h-[360px] w-[360px] rounded-full bg-[#38BDF8] opacity-55" />

      {/* Login container */}
      <div className="relative z-10 w-full max-w-[480px] overflow-hidden rounded-[32px] bg-white shadow-[0_30px_70px_rgba(15,23,42,0.28)]">

        {/* Logo */}
        <div className="flex items-center justify-center bg-gradient-to-br from-[#38BDF8] via-[#007bb9] to-[#006194] px-6 py-8">
          <img
            alt="MedSync Logo"
            className="h-28 w-28 rounded-full border-4 border-white object-cover object-center shadow-lg"
            src="/logo.jpg"
          />
        </div>

        <div className="px-8 py-8">

          <h2 className="mb-2 text-center text-3xl font-extrabold text-[#0F172A]">
            Welcome Back!
          </h2>

          <p className="mb-6 text-center text-sm text-[#707881]">
            Enter your username and password.
          </p>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Error message */}
            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-sm font-medium text-red-600"
              >
                {error}
              </p>
            )}

            {/* Username */}
            <div className="relative">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 fill-none stroke-current text-[#707881]"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
              </svg>

              <input
                id="username"
                aria-label="Username"
                type="text"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter Username"
                autoComplete="username"
                required
                className="h-12 w-full rounded-full border border-[#E2E8F0] bg-[#F1F5F9] pl-11 pr-4 text-sm text-[#0F172A] placeholder:text-[#707881] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0284C7]/15"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 fill-none stroke-current text-[#707881]"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V6a4 4 0 0 1 8 0v4M12 15v2" />
              </svg>

              <input
                id="password"
                aria-label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter Password"
                autoComplete="current-password"
                required
                className="h-12 w-full rounded-full border border-[#E2E8F0] bg-[#F1F5F9] pl-11 pr-12 text-sm text-[#0F172A] placeholder:text-[#707881] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0284C7]/15"
              />

              {/* Show / hide password */}
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/70 text-[#707881] shadow-sm transition hover:bg-white hover:text-[#0F172A]"
              >
                {showPassword ? (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-[18px] w-[18px] fill-none stroke-current"
                    style={{ strokeWidth: 1.8 }}
                  >
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M3 3l18 18" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-[18px] w-[18px] fill-none stroke-current"
                    style={{ strokeWidth: 1.8 }}
                  >
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>

            {/* Forgot password */}
            <div className="text-right">
              <a
                href="#"
                className="text-xs font-medium text-[#0F172A] no-underline hover:underline"
              >
                Forget Password?
              </a>
            </div>

            {/* Login button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-[50px] w-full rounded-full bg-gradient-to-r from-[#006194] to-[#38BDF8] text-base font-bold text-white shadow-[0_10px_22px_rgba(0,97,148,0.30)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(0,97,148,0.36)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Logging in...' :ng> = {
  'Administrator': '/admin/dashboard',
  'Branch Manager': '/branch-manager/dashboard',
  'Doctor': '/doctor/dashboard',
  'Receptionist': '/receptionist/dashboard',
};

export const Login = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login({ username: email, password });
      const userData = await getMe();
      const userProfile: UserProfile = {
        id: userData.user_id,
        username: userData.username,
        firstName: userData.first_name || '',
        lastName: userData.last_name || '',
        role: userData.role as UserRole,
        roleTitle: `${userData.role} Portal`,
        branchId: userData.branch_id ?? undefined,
        branchName: userData.branch_name || (userData.branch_id ? `Branch #${userData.branch_id}` : 'Central Branch'),
        mustChangePassword: Boolean(userData.must_change_password),
      };
      setUser(userProfile);
      const role = userData.role;

      const targetPath = ROLE_DASHBOARD_MAP[role] || '/receptionist/dashboard';
      navigate(targetPath, { replace: true });
    } catch (loginError) {
      const message = loginError instanceof ApiError && loginError.status >= 500
        ? 'The login service is temporarily unavailable. Please try again shortly.'
        : loginError instanceof TypeError
        ? 'Unable to connect to the login service. Please try again shortly.'
        : loginError instanceof Error
        ? loginError.message
        : 'Unable to connect to the server. Please try again later.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#007bb9] px-6 py-10 text-[#0F172A] antialiased">
      <div className="absolute -left-40 -top-32 h-[520px] w-[520px] rounded-full bg-[#006194]" />
      <div className="absolute -bottom-80 -right-32 h-[640px] w-[640px] rounded-full bg-[#0F172A] opacity-90" />
      <div className="absolute bottom-[-140px] left-[20%] h-[360px] w-[360px] rounded-full bg-[#38BDF8] opacity-55" />

      <div className="relative z-10 w-full max-w-[480px] overflow-hidden rounded-[32px] bg-white shadow-[0_30px_70px_rgba(15,23,42,0.28)]">
        <div className="flex items-center justify-center bg-gradient-to-br from-[#38BDF8] via-[#007bb9] to-[#006194] px-6 py-8">
          <img
            alt="MedSync Logo"
            className="h-28 w-28 rounded-full border-4 border-white object-cover object-center shadow-lg"
            src="/logo.jpg"
          />
        </div>

        <div className="px-8 py-8">
          <h2 className="mb-2 text-center text-3xl font-extrabold text-[#0F172A]">Welcome Back!</h2>
          <p className="mb-6 text-center text-sm text-[#707881]">Enter your username and password.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <div className="relative">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 fill-none stroke-current text-[#707881]" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
              </svg>
              <input
                id="username"
                aria-label="Username"
                type="text"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter Username"
                autoComplete="username"
                required
                className="h-12 w-full rounded-full border border-[#E2E8F0] bg-[#F1F5F9] pl-11 pr-4 text-sm text-[#0F172A] placeholder:text-[#707881] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0284C7]/15"
              />
            </div>

            <div className="relative">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 fill-none stroke-current text-[#707881]" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V6a4 4 0 0 1 8 0v4M12 15v2" />
              </svg>
              <input
                id="password"
                aria-label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter Password"
                autoComplete="current-password"
                required
                className="h-12 w-full rounded-full border border-[#E2E8F0] bg-[#F1F5F9] pl-11 pr-12 text-sm text-[#0F172A] placeholder:text-[#707881] focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0284C7]/15"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/70 text-[#707881] shadow-sm transition hover:bg-white hover:text-[#0F172A]"
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-none stroke-current" style={{ strokeWidth: 1.8 }}>
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                    <path d="M3 3l18 18" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-none stroke-current" style={{ strokeWidth: 1.8 }}>
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>

            <div className="text-right">
              <a href="#" className="text-xs font-medium text-[#0F172A] no-underline hover:underline">
                Forget Password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="h-[50px] w-full rounded-full bg-gradient-to-r from-[#006194] to-[#38BDF8] text-base font-bold text-white shadow-[0_10px_22px_rgba(0,97,148,0.30)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(0,97,148,0.36)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
