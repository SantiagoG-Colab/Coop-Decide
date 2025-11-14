
import React from 'react';
import { Decision } from '../types';
import { ArrowRightIcon, PlusIcon, ResultsIcon } from './icons';

interface HomeProps {
    decisions: Decision[];
    onStartNew: () => void;
    onSelectDecision: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ decisions, onStartNew, onSelectDecision }) => {
    const recentDecisions = decisions.slice(0, 3); // Show latest 3

    return (
        <div className="max-w-5xl mx-auto animate-[fade-in_0.5s_ease-out]">
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
            <div className="text-center py-16 md:py-24">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
                    Decision Explorer
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-400">
                    Navigate complex choices with clarity. Our PAPRIKA-powered process helps your cooperative find the best path forward, together.
                </p>
                <div className="mt-10">
                    <button
                        onClick={onStartNew}
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white bg-brand-accent rounded-lg shadow-md transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent text-lg"
                    >
                        <PlusIcon className="text-xl" />
                        Start a Decision Process
                    </button>
                </div>
            </div>

            {decisions.length > 0 && (
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6">Recent Decisions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recentDecisions.map(decision => (
                            <button 
                                key={decision.id}
                                onClick={() => onSelectDecision(decision.id)}
                                className="bg-transparent p-6 rounded-xl border border-slate-700 text-left hover:border-brand-accent hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <div className="flex items-start justify-between">
                                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-brand-accent transition-colors">
                                        {decision.title}
                                    </h3>
                                    <ResultsIcon className="text-2xl text-slate-500"/>
                                </div>
                                <p className="text-sm text-slate-400 mb-4 line-clamp-2">{decision.context}</p>
                                <div className="flex items-center justify-between text-sm text-slate-500">
                                    <span>{decision.rankings.length} participant(s)</span>
                                    <span className="flex items-center gap-1 font-semibold text-slate-400 group-hover:text-brand-accent transition-colors">
                                        View Results
                                        <ArrowRightIcon className="text-base transition-transform group-hover:translate-x-1" />
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Home;
