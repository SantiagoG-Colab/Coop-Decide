
import React from 'react';
import { User } from '../types';
import { GoogleIcon } from './icons';

interface AuthProps {
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
  isExpanded: boolean;
}

const Auth: React.FC<AuthProps> = ({ user, onLogin, onLogout, isExpanded }) => {
  if (user) {
    return (
      <div className="text-center mt-auto pt-6 border-t border-slate-800">
        {isExpanded ? (
          <>
            <p className="text-sm text-slate-400 mb-2">
              Signed in as <span className="font-semibold">{user.name}</span>
            </p>
            <button
              onClick={onLogout}
              className="text-sm text-brand-accent hover:underline focus:outline-none"
            >
              Sign out
            </button>
          </>
        ) : (
           <div className="flex flex-col items-center gap-1">
              <span className="flex items-center justify-center h-8 w-8 rounded-full bg-slate-700 text-slate-300 font-semibold">
                  {user.name.charAt(0).toUpperCase()}
              </span>
              <button onClick={onLogout} className="text-xs text-brand-accent hover:underline">Sign out</button>
           </div>
        )}
      </div>
    );
  }

  return (
    <div className="mt-auto pt-6 border-t border-slate-800">
      <button
        onClick={onLogin}
        className={`w-full flex items-center justify-center gap-3 px-4 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 bg-white text-slate-700 hover:bg-slate-100 border border-slate-300 ${!isExpanded ? 'p-2' : ''}`}
      >
        <GoogleIcon className="h-5 w-5" />
        {isExpanded && <span>Sign in with Google</span>}
      </button>
    </div>
  );
};

export default Auth;
