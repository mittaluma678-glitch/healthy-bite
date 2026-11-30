import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage({ navigate }) {
  const { login } = useAuth();
  const [emailOrPhone, setEmailOrPhone] = useState('ananya.s@pes.edu');
  const [password, setPassword] = useState('healthy123');

  const handleLogin = (e) => {
    e.preventDefault();
    login(emailOrPhone, password);
    navigate('home');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] px-margin py-8 max-w-md mx-auto w-full">
      <div className="w-full bg-surface-container-lowest p-6 md:p-8 rounded-3xl border border-surface-container shadow-xl">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-bold text-2xl mx-auto shadow-sm mb-3">
            🥗
          </div>
          <h1 className="font-headline-lg-mobile text-xl md:text-2xl font-extrabold text-on-surface">
            Welcome Back!
          </h1>
          <p className="font-body-sm text-xs text-on-surface-variant mt-1">
            Log in to access your campus meal pass and loyalty streak
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-3.5">
          <div>
            <label className="text-xs font-bold text-on-surface block mb-1">
              Campus Email or Mobile Number
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined text-[18px] absolute left-3 text-outline">
                account_circle
              </span>
              <input 
                type="text"
                required
                className="w-full pl-9 pr-3 py-2.5 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container text-on-surface"
                placeholder="name@university.edu or 9876543210"
                value={emailOrPhone}
                onChange={e => setEmailOrPhone(e.target.value)}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-on-surface">Password</label>
              <button type="button" className="text-[11px] text-primary-container hover:underline">
                Forgot?
              </button>
            </div>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined text-[18px] absolute left-3 text-outline">
                lock
              </span>
              <input 
                type="password"
                required
                className="w-full pl-9 pr-3 py-2.5 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container text-on-surface"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-3 rounded-full bg-primary-container text-on-primary font-bold text-xs shadow-md hover:bg-primary transition-all active:scale-98 mt-2"
          >
            Log In to HealthyBite
          </button>
        </form>

        {/* Quick Demo Fill */}
        <div className="mt-4 p-2.5 bg-surface-container-low rounded-xl text-center border border-surface-container">
          <p className="text-[10px] text-on-surface-variant">
            ⚡ <strong>Instant Demo Access:</strong> Prefilled with Student Ambassador credentials. Click Log In above!
          </p>
        </div>

        {/* Bottom Switch */}
        <div className="text-center mt-5 pt-4 border-t border-surface-container text-xs text-on-surface-variant">
          <span>Don't have an account yet? </span>
          <button 
            onClick={() => navigate('signup')}
            className="text-primary-container font-bold hover:underline"
          >
            Create Student Account
          </button>
        </div>
      </div>
    </div>
  );
}
