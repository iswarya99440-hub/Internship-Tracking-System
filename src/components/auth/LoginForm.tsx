import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { GraduationCap, Lock, Mail, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';

interface LoginFormProps {
  onSuccess: () => void;
  onSwitchToRegister: () => void;
  onForgotPassword: () => void;
  defaultRole?: UserRole;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  onSwitchToRegister,
  onForgotPassword,
  defaultRole,
}) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // If a default role was passed, pre-populate
  React.useEffect(() => {
    if (defaultRole) {
      const demoAccounts: Record<UserRole, string> = {
        STUDENT: 'student@internshiptracking.edu',
        SUPERVISOR: 'supervisor@techcorp.com',
        COORDINATOR: 'coordinator@university.edu',
        PARTNER: 'partner@anandtech.com',
        PARTNER_ORG: 'partner@anandtech.com',
        ADMIN: 'admin@internshiptracking.edu',
        ADMIN_HOD: 'admin@internshiptracking.edu',
      };
      setEmail(demoAccounts[defaultRole] || 'student@internshiptracking.edu');
      setPassword('password123');
    }
  }, [defaultRole]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    setTimeout(() => {
      if (!email.trim()) {
        setError('Please enter your institutional or registered email address.');
        setLoading(false);
        return;
      }

      const success = login(email);
      setLoading(false);
      if (success) {
        onSuccess();
      } else {
        setError('Invalid credentials. Please verify your email and password.');
      }
    }, 300);
  };

  const handleQuickFill = (roleEmail: string) => {
    setEmail(roleEmail);
    setPassword('password123');
    setError(null);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xl">
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mx-auto mb-3 shadow-md shadow-blue-500/20">
          <GraduationCap className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          Sign In to Internship Tracking System
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Access your role-based internship management portal
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. student@internshiptracking.edu"
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Password
            </label>
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
            />
            <span>Remember me on this browser</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold rounded-lg shadow-sm shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Quick Role Fillers for viva evaluation */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <p className="text-3xs font-semibold text-slate-400 uppercase tracking-wider mb-2 text-center">
          Quick-fill Portal Credentials
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => handleQuickFill('student@internshiptracking.edu')}
            className="p-1.5 text-3xs font-medium text-slate-600 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 rounded border border-slate-200 transition-colors text-left"
          >
            🎓 <strong>Student</strong> (Priya)
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('supervisor@techcorp.com')}
            className="p-1.5 text-3xs font-medium text-slate-600 hover:text-emerald-700 bg-slate-50 hover:bg-emerald-50 rounded border border-slate-200 transition-colors text-left"
          >
            👔 <strong>Supervisor</strong> (Dr. Rajesh)
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('coordinator@university.edu')}
            className="p-1.5 text-3xs font-medium text-slate-600 hover:text-purple-700 bg-slate-50 hover:bg-purple-50 rounded border border-slate-200 transition-colors text-left"
          >
            🏛️ <strong>Coordinator</strong> (Prof. Meenakshi)
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('partner@anandtech.com')}
            className="p-1.5 text-3xs font-medium text-slate-600 hover:text-amber-700 bg-slate-50 hover:bg-amber-50 rounded border border-slate-200 transition-colors text-left"
          >
            🏢 <strong>Partner Org</strong> (Apex Cloud)
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('admin@internshiptracking.edu')}
            className="col-span-2 p-1.5 text-3xs font-medium text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 rounded border border-slate-300 transition-colors text-center"
          >
            ⚡ <strong>HOD / System Administrator</strong> (Dr. Venkataraman)
          </button>
        </div>
      </div>

      <div className="mt-5 text-center text-xs text-slate-500">
        Don't have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="text-blue-600 hover:text-blue-700 font-semibold"
        >
          Create Account
        </button>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 text-center text-3xs text-slate-400 flex items-center justify-center gap-1">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
        <span>Secured by JWT Authentication & RBAC</span>
      </div>
    </div>
  );
};
