
import React, { useState } from 'react';
import { generateInitialIdeas } from '../services/geminiService';
import { SparklesIcon, ArrowRightIcon } from './icons';

interface DecisionSetupProps {
  onSetupComplete: (id: string, title: string, context: string, options: string[], criteria: string[]) => void;
}

const DecisionSetup: React.FC<DecisionSetupProps> = ({ onSetupComplete }) => {
  const [title, setTitle] = useState('');
  const [context, setContext] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please provide a title for the decision.');
      return;
    }
    setIsLoading(true);
    setError(null);

    try {
      const { options, criteria } = await generateInitialIdeas(title, context);
      const decisionId = `decision-${Date.now()}`;
      onSetupComplete(decisionId, title, context, options, criteria);
    } catch (err) {
      setError('Failed to generate ideas. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Define a New Decision</h2>
        <p className="mt-2 text-lg text-slate-400">Describe the decision, and let AI generate potential options and evaluation criteria to get you started.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="p-8 bg-transparent rounded-xl border border-slate-700">
          <div className="space-y-6">
            <div>
              <label htmlFor="decision-title" className="block text-sm font-medium text-slate-300 mb-2">
                Decision Title
              </label>
              <input
                type="text"
                id="decision-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Choosing a new project management tool"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 text-white rounded-md focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
                required
              />
            </div>

            <div>
              <label htmlFor="decision-context" className="block text-sm font-medium text-slate-300 mb-2">
                Relevant Information & Context
              </label>
              <textarea
                id="decision-context"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                rows={5}
                placeholder="Provide details about the constraints, goals, team members involved, etc. This will help generate better options and criteria."
                className="w-full px-4 py-2 bg-slate-800 border border-slate-600 text-white rounded-md focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
              />
            </div>
          </div>
        </div>

        {error && <div className="text-red-400 bg-red-500/10 p-4 rounded-md text-sm">{error}</div>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading || !title.trim()}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 font-semibold text-white bg-brand-accent rounded-lg shadow-md transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent disabled:bg-slate-400 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              <>
                <SparklesIcon className="text-lg" />
                Generate Options & Criteria
                <ArrowRightIcon className="text-lg" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DecisionSetup;
