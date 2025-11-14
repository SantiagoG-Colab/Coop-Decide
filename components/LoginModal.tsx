import React, { useState, useEffect } from 'react';
import { GoogleIcon } from './icons';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [name, setName] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(''); // Reset name on open
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 transition-opacity animate-[fade-in_0.2s_ease-out]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
      `}</style>
      <div 
        className="bg-slate-800 rounded-xl shadow-2xl p-8 w-full max-w-md border border-slate-700"
        onClick={e => e.stopPropagation()}
      >
        <h2 id="login-modal-title" className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
            <GoogleIcon className="h-6 w-6" />
            Simulated Sign-In
        </h2>
        <p className="text-slate-400 mb-6">To proceed, please enter your name. This is a simulation and no data is sent to Google.</p>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="user-name" className="block text-sm font-medium text-slate-300 mb-2">
                Your Name
            </label>
            <input
                type="text"
                id="user-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Alex"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
                required
                autoFocus
            />
          </div>
          <div className="mt-8 flex justify-end gap-4">
            <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 text-sm font-semibold text-slate-300 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all"
            >
                Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="px-6 py-2 text-sm font-semibold text-white bg-brand-accent rounded-lg shadow-md transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent disabled:bg-slate-600 disabled:cursor-not-allowed"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
