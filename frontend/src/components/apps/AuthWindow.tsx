import React, { useState, useEffect } from 'react';
import { LogOut, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useWindowStore } from '../../store/useWindowStore';

interface AuthWindowProps {
  defaultMode?: 'login' | 'register';
}

export const AuthWindow: React.FC<AuthWindowProps> = ({ defaultMode = 'login' }) => {
  const { user, isAuthenticated, setAuth, logout, enableGuestMode, error, setError, clearError } = useAuthStore();
  const { closeWindow } = useWindowStore();

  const [mode, setMode] = useState<'login' | 'register'>(defaultMode);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form states
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');

  // Sync mode when defaultMode prop changes
  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setLoading(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usernameOrEmail, password }),
        signal: controller.signal,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || data.error || 'Login failed');
      }

      if (!data.token || !data.user) {
        throw new Error('Login response is missing token or user');
      }

      setAuth(data.token, data.user);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('Login request timed out. Check that the backend is running.');
      } else {
        setError(err instanceof Error ? err.message : 'Authentication error');
      }
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setSuccessMessage(null);
    setLoading(true);

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, fullName, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data.details) {
          const firstKey = Object.keys(data.details)[0];
          throw new Error(`${firstKey}: ${data.details[firstKey]}`);
        }
        throw new Error(data.message || data.error || 'Registration failed');
      }

      // Show success message with user info
      setSuccessMessage(`✅ Welcome, ${data.fullName || data.username}! Your workspace has been created successfully.`);
      // Clear form
      setUsername('');
      setEmail('');
      setFullName('');
      setPassword('');
    } catch (err: any) {
      setError(err.message || 'Registration error');
    } finally {
      setLoading(false);
    }
  };

  if (isAuthenticated && user) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-xl border-2 border-sky-400/40">
          {user.fullName.charAt(0).toUpperCase()}
        </div>

        <div className="space-y-1">
          <h3 className="text-lg font-bold text-slate-100">{user.fullName}</h3>
          <p className="text-xs text-sky-400 font-mono">@{user.username}</p>
          <p className="text-xs text-slate-400">{user.email}</p>
        </div>

        <div className="w-full max-w-sm p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-left space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Workspace URL:</span>
            <span className="font-mono text-sky-400 text-[11px] truncate">
              https://mydevdesk.app/{user.username}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Account Role:</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20">
              {user.role || 'USER'}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Cloud Sync:</span>
            <span className="flex items-center gap-1 text-emerald-400 text-xs">
              <CheckCircle size={12} /> Active (PostgreSQL)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full max-w-sm">
          <button
            onClick={() => {
              logout();
            }}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-medium transition-all"
          >
            <LogOut size={14} />
            Sign Out
          </button>
          <button
            onClick={() => closeWindow('auth')}
            className="flex-1 py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-all"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-4 flex flex-col justify-center space-y-4">
      {/* Mode Tabs */}
      <div className="flex bg-slate-950/80 p-1 rounded-xl border border-slate-800">
        <button
          onClick={() => {
            setMode('login');
            clearError();
            setSuccessMessage(null);
          }}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            mode === 'login' ? 'bg-sky-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Sign In
        </button>
        <button
          onClick={() => {
            setMode('register');
            clearError();
            setSuccessMessage(null);
          }}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            mode === 'register' ? 'bg-sky-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Create Workspace
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
          <AlertCircle size={15} className="shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {successMessage && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
          <CheckCircle size={15} className="shrink-0 text-emerald-400" />
          <span>{successMessage}</span>
        </div>
      )}

      {mode === 'login' ? (
        <form onSubmit={handleLogin} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1">Username or Email</label>
            <input
              type="text"
              required
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
              placeholder="e.g. sarawer"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-xs text-slate-100 placeholder-slate-600"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-xs text-slate-100 placeholder-slate-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-slate-950 font-semibold text-xs transition-all disabled:opacity-50 shadow-lg shadow-sky-500/20"
          >
            {loading ? 'Authenticating...' : 'Sign In to Workspace'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="space-y-3">
          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Sarawer Hosen"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-xs text-slate-100 placeholder-slate-600"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1">Workspace Username (URL ID)</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="sarawer"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-xs text-slate-100 placeholder-slate-600 font-mono"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="sarawer@example.com"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-xs text-slate-100 placeholder-slate-600"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-300 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-xs text-slate-100 placeholder-slate-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-slate-950 font-semibold text-xs transition-all disabled:opacity-50 shadow-lg shadow-sky-500/20"
          >
            {loading ? 'Creating Workspace...' : 'Create Cloud Workspace'}
          </button>
        </form>
      )}

      <div className="pt-2 border-t border-slate-800/80 text-center">
        <button
          onClick={() => {
            enableGuestMode();
            closeWindow('auth');
          }}
          className="text-xs text-slate-400 hover:text-sky-400 underline underline-offset-4 transition-colors"
        >
          Continue as Guest (In-Memory Session)
        </button>
      </div>
    </div>
  );
};
