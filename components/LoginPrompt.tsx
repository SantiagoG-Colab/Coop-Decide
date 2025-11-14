
import React from 'react';
import { GoogleIcon } from './icons';

interface LoginPromptProps {
  onLogin: () => void;
}

const LoginPrompt: React.FC<LoginPromptProps> = ({ onLogin }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-transparent rounded-xl border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-2">Authentication Required</h2>
        <p className="text-slate-300 mb-6">Please sign in to participate in the ranking process.</p>
        <button
            onClick={onLogin}
            className="inline-flex items-center justify-center gap-3 px-6 py-3 text-sm font-semibold rounded-lg transition-all duration-200 bg-white text-slate-700 hover:bg-slate-100 border border-slate-300 shadow-sm"
        >
            <GoogleIcon className="h-5 w-5" />
            Sign in with Google
        </button>
    </div>
  );
};

export default LoginPrompt;
