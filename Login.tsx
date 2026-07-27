import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  School,
  X,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import { AdminUser } from '../types';
import { Btn } from '../components/common/UI';

interface LoginPageProps {
  admins: AdminUser[];
  setAdmins: React.Dispatch<React.SetStateAction<AdminUser[]>>;
  onLogin: (user: AdminUser) => void;
  customLogo: string | null;
}

export function LoginPage({
  admins,
  onLogin,
  customLogo,
}: LoginPageProps) {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  // Failure modal state with contact numbers
  const [showFailureModal, setShowFailureModal] = useState(false);
  const [failureReason, setFailureReason] = useState('');

  // First-time login welcome modal state
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [pendingUser, setPendingUser] = useState<AdminUser | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowFailureModal(false);

    const inputUser = usernameOrEmail.trim();
    const inputPass = password.trim();

    if (!inputUser || !inputPass) {
      setFailureReason('Please enter both your username/email and password.');
      setShowFailureModal(true);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const query = inputUser.toLowerCase();
      // Match admin by username, email, or name
      const matchedUser = admins.find(
        (a) =>
          a.username.toLowerCase() === query ||
          a.email.toLowerCase() === query ||
          a.name.toLowerCase() === query
      );

      if (matchedUser) {
        if (matchedUser.status === 'inactive') {
          setFailureReason('This account has been deactivated by the administrator.');
          setShowFailureModal(true);
          setIsLoading(false);
          return;
        }

        const expectedPassword =
          matchedUser.password ||
          (matchedUser.username.toLowerCase() === 'najib' ? 'Najib@123' : 'Password123');

        if (inputPass !== expectedPassword) {
          setFailureReason('Incorrect password provided for this account.');
          setShowFailureModal(true);
          setIsLoading(false);
          return;
        }

        // Single login enforcement: register active session token
        const sessionToken = `sess_${Date.now()}_${Math.random().toString(36).substring(2)}`;
        try {
          localStorage.setItem(`edumanage_active_session_${matchedUser.username}`, sessionToken);
        } catch {}

        const updatedUser: AdminUser = {
          ...matchedUser,
          lastLogin: 'Just now',
        };

        // Check if this account has logged in before
        const hasWelcomed = localStorage.getItem(`edumanage_welcomed_${matchedUser.username}`);
        if (!hasWelcomed) {
          setPendingUser(updatedUser);
          setShowWelcomeModal(true);
          setIsLoading(false);
        } else {
          onLogin(updatedUser);
        }
      } else {
        // Fallback check for default admin Najib
        if (query === 'najib' && inputPass === 'Najib@123') {
          const najibUser: AdminUser = {
            id: 'adm1',
            username: 'Najib',
            password: 'Najib@123',
            name: 'Najib Lule',
            role: 'Super Admin',
            email: 'najiblule73@gmail.com',
            status: 'active',
            lastLogin: 'Just now',
            avatarColor: 'bg-indigo-600',
          };
          const hasWelcomed = localStorage.getItem(`edumanage_welcomed_najib`);
          if (!hasWelcomed) {
            setPendingUser(najibUser);
            setShowWelcomeModal(true);
            setIsLoading(false);
          } else {
            onLogin(najibUser);
          }
        } else {
          setFailureReason('Account credentials not recognized or authentication failed.');
          setShowFailureModal(true);
          setIsLoading(false);
        }
      }
    }, 400);
  };

  const handleCompleteWelcome = () => {
    if (pendingUser) {
      try {
        localStorage.setItem(`edumanage_welcomed_${pendingUser.username}`, 'true');
      } catch {}
      onLogin(pendingUser);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Background Decorative Ambient Blur */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Clean Centered Login Card with Motion Transition */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="w-full max-w-sm bg-slate-900/90 border border-slate-800 p-8 rounded-3xl shadow-2xl backdrop-blur-2xl z-10 relative"
      >
        {/* Top Logo */}
        <div className="flex flex-col items-center mb-6">
          {customLogo ? (
            <img
              src={customLogo}
              alt="School Logo"
              className="w-20 h-20 rounded-2xl object-cover border-2 border-indigo-500/40 shadow-lg shadow-indigo-500/20"
            />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-xl shadow-indigo-500/30 border border-indigo-400/30">
              <School size={36} />
            </div>
          )}
          <h1 className="mt-3 font-black text-slate-100 text-lg tracking-tight">School Management Portal</h1>
          <p className="text-xs text-slate-400 font-medium">Secure Administrative Sign In</p>
        </div>

        {/* Clean Login Form */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                required
                placeholder="Username or Email"
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
              />
            </div>
          </div>

          <div>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-slate-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
              />
              <span>Remember</span>
            </label>
          </div>

          <Btn
            type="submit"
            variant="primary"
            disabled={isLoading}
            className="w-full !py-3 font-bold text-sm bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 rounded-2xl mt-2 cursor-pointer"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Sign In <ArrowRight size={16} />
              </span>
            )}
          </Btn>
        </form>
      </motion.div>

      {/* Login Failure Popup Modal with Admin Contact Numbers */}
      <AnimatePresence>
        {showFailureModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl text-slate-100 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-rose-400 font-bold text-base">
                  <div className="w-9 h-9 rounded-xl bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                    <AlertCircle size={20} />
                  </div>
                  <span>Authentication Failed</span>
                </div>
                <button
                  onClick={() => setShowFailureModal(false)}
                  className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 cursor-pointer transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {failureReason}
              </p>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
                  <PhoneCall size={15} />
                  <span>Contact System Administrator</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  If you are experiencing issues signing in or require account activation, please contact admin support immediately at:
                </p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href="tel:0742918241"
                    className="p-2.5 rounded-xl bg-slate-900 hover:bg-indigo-950/40 border border-slate-800 hover:border-indigo-500/40 text-center font-mono font-bold text-xs text-slate-200 transition-all flex items-center justify-center gap-2"
                  >
                    <span>0742918241</span>
                  </a>
                  <a
                    href="tel:0781581249"
                    className="p-2.5 rounded-xl bg-slate-900 hover:bg-indigo-950/40 border border-slate-800 hover:border-indigo-500/40 text-center font-mono font-bold text-xs text-slate-200 transition-all flex items-center justify-center gap-2"
                  >
                    <span>0781581249</span>
                  </a>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <Btn
                  variant="primary"
                  onClick={() => setShowFailureModal(false)}
                  className="!text-xs !py-2.5 !px-5"
                >
                  Try Again
                </Btn>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* First-Time Login Welcome Transition Note Modal */}
      <AnimatePresence>
        {showWelcomeModal && pendingUser && (
          <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              className="w-full max-w-md bg-slate-900 border border-indigo-500/30 rounded-3xl p-8 shadow-2xl text-slate-100 space-y-5 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-emerald-500 to-indigo-500" />
              
              <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/10">
                <Sparkles size={32} />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-black text-white tracking-tight">
                  Welcome, {pendingUser.name}!
                </h2>
                <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">
                  First-Time Account Login Transition
                </p>
                <p className="text-xs text-slate-300 leading-relaxed pt-2">
                  Welcome to your new School Management Portal! Your account (<span className="font-mono font-bold text-white">{pendingUser.username}</span>) has been successfully authenticated. We are thrilled to have you onboard for seamless administration.
                </p>
              </div>

              <div className="pt-4">
                <Btn
                  variant="primary"
                  onClick={handleCompleteWelcome}
                  className="w-full !py-3 text-sm font-bold bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Enter Portal Dashboard</span>
                  <ArrowRight size={16} />
                </Btn>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
