
import React, { useMemo, useState } from 'react';
import { Decision, User, Affinity } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PlusIcon, ArrowPathIcon, ShareIcon, PrintIcon } from './icons';

interface DecisionResultsProps {
  decision: Decision;
  user: User | null;
  onStartNew: () => void;
  onStartRanking: () => void;
  onLogin: () => void;
}

const affinityScoreMap: Record<Affinity, number> = {
  [Affinity.HIGH]: 2,
  [Affinity.NEUTRAL]: 1,
  [Affinity.LOW]: 0,
};

const COLORS = ['#04A776', '#EEDC3A', '#2589BD', '#74CBB2', '#F4EB8B', '#8FC4E2'];


const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-slate-800/80 backdrop-blur-sm border border-slate-600 rounded-lg shadow-lg text-white">
        <p className="font-bold text-brand-accent">{label}</p>
        <p className="text-sm">{`Weighted Score: ${payload[0].value.toFixed(2)}`}</p>
      </div>
    );
  }
  return null;
};

const DecisionResults: React.FC<DecisionResultsProps> = ({ decision, user, onStartNew, onStartRanking, onLogin }) => {
  const [copied, setCopied] = useState(false);
  
  const criteriaScores = useMemo(() => {
    const aggregateVotes: { [key: string]: number } = decision.criteria.reduce(
      (acc, crit) => ({ ...acc, [crit]: 0 }),
      {}
    );

    decision.rankings.forEach(ranking => {
      for (const criterion in ranking.votes) {
        if (aggregateVotes.hasOwnProperty(criterion)) {
          aggregateVotes[criterion] += ranking.votes[criterion];
        }
      }
    });

    return Object.entries(aggregateVotes)
      .map(([name, score]) => ({ name, score }))
      .sort((a, b) => b.score - a.score);
  }, [decision]);

  const optionScores = useMemo(() => {
    if (!decision.affinityGrid || decision.rankings.length === 0) {
      return [];
    }

    const criteriaWeightMap = criteriaScores.reduce((acc, crit) => {
        acc[crit.name] = crit.score;
        return acc;
    }, {} as Record<string, number>);

    return decision.options
      .map(option => {
        let totalScore = 0;
        for (const criterion of decision.criteria) {
          const affinity = decision.affinityGrid![option][criterion];
          const affinityScore = affinityScoreMap[affinity];
          const criterionWeight = criteriaWeightMap[criterion] || 0;
          totalScore += affinityScore * criterionWeight;
        }
        return { name: option, score: totalScore };
      })
      .sort((a, b) => b.score - a.score);
  }, [decision, criteriaScores]);
  
  const userHasRanked = useMemo(() => {
    if (!user) return false;
    return decision.rankings.some(r => r.userId === user.id);
  }, [decision.rankings, user]);
  
  const participants = useMemo(() => 
    Array.from(new Set(decision.rankings.map(r => r.userName).filter(Boolean)))
  , [decision.rankings]);

  const handleParticipateClick = () => {
    if (user) {
      onStartRanking();
    } else {
      onLogin();
    }
  };

  const handleShare = () => {
    if (!decision) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#/decision/${decision.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(err => {
      console.error('Failed to copy link: ', err);
      alert('Failed to copy link.');
    });
  };

  const renderChart = (title: string, data: {name: string, score: number}[]) => (
     <div className="bg-transparent p-6 sm:p-8 rounded-xl border border-slate-700 print:border-gray-300 print:shadow-none">
        <h3 className="text-xl font-semibold text-white mb-6 print:text-black">{title}</h3>
        {data.length > 0 ? (
            <div style={{ width: '100%', height: 150 + data.length * 35 }}>
                <ResponsiveContainer>
                    <BarChart
                        data={data}
                        layout="vertical"
                        margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
                    >
                        <XAxis type="number" hide />
                        <YAxis 
                            dataKey="name" 
                            type="category" 
                            width={150} 
                            tick={{ fill: '#d1d5db', fontSize: 14 }}
                            axisLine={false}
                            tickLine={false}
                            interval={0}
                        />
                        <Tooltip
                            cursor={{ fill: 'rgba(200, 56, 23, 0.1)' }}
                            content={<CustomTooltip />}
                        />
                        <Bar dataKey="score" barSize={30} radius={[0, 8, 8, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        ) : (
            <div className="text-center py-12">
                <p className="text-slate-400 print:text-gray-600">No rankings have been submitted yet to calculate results.</p>
            </div>
        )}
      </div>
  );

  const renderAffinityMatrix = () => {
    if (!decision.affinityGrid) return null;

    const affinityColors: Record<Affinity, string> = {
        [Affinity.HIGH]: 'bg-green-500/20 text-green-300 print:bg-green-100 print:text-green-800 print:border print:border-green-200',
        [Affinity.NEUTRAL]: 'bg-slate-700 text-slate-300 print:bg-gray-100 print:text-gray-800 print:border print:border-gray-200',
        [Affinity.LOW]: 'bg-red-500/10 text-red-400 print:bg-red-100 print:text-red-800 print:border print:border-red-200',
    };

    return (
        <div className="bg-transparent p-6 sm:p-8 rounded-xl border border-slate-700 print:border-gray-300 print:shadow-none">
            <h3 className="text-xl font-semibold text-white mb-2 print:text-black">Affinity Matrix Summary</h3>
            <p className="text-sm text-slate-400 mb-6 print:text-gray-600">This grid shows the agreed-upon affinity between each option and criterion, which weights the final scores.</p>
            <div className="overflow-x-auto">
                <table className="min-w-full border-separate" style={{borderSpacing: '0.5rem'}}>
                    <thead>
                        <tr>
                            <th className="sticky left-0 bg-brand-dark p-4 text-left text-sm font-semibold text-white z-10 print:static print:bg-white print:text-black">Criteria</th>
                            {decision.options.map(option => (
                                <th key={option} className="p-2 text-sm font-semibold text-white text-center min-w-[120px] print:text-black">
                                    {option}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {decision.criteria.map(criterion => (
                            <tr key={criterion}>
                                <td className="sticky left-0 bg-brand-dark p-4 text-sm font-semibold text-slate-300 text-left align-top z-10 print:static print:bg-white print:text-gray-800">{criterion}</td>
                                {decision.options.map(option => (
                                    <td key={option} className="align-middle">
                                        <div
                                            className={`w-full h-16 p-2 text-sm font-bold rounded-lg flex items-center justify-center text-center ${affinityColors[decision.affinityGrid![option][criterion]]}`}
                                        >
                                            {decision.affinityGrid![option][criterion]}
                                        </div>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
  };


  return (
    <div className="max-w-5xl mx-auto print:max-w-none print:mx-0">
      <div className="flex flex-col sm:flex-row justify-between sm:items-start mb-8 gap-4">
        <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white print:text-black">Decision Results</h2>
            <p className="mt-2 text-lg text-slate-400 print:text-gray-600">
                {`"${decision.title}"`}
            </p>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-shrink-0 print:hidden">
            <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-semibold text-white bg-slate-700 rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all text-sm"
            >
                <PrintIcon className="text-lg" />
                Print Results
            </button>
            <button
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-semibold text-white bg-slate-700 rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all text-sm"
            >
                <ShareIcon className="text-lg" />
                {copied ? 'Link Copied!' : 'Share Decision'}
            </button>
            {!userHasRanked && (
                 <button
                    onClick={handleParticipateClick}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-semibold text-brand-accent bg-brand-accent/20 rounded-lg hover:bg-brand-accent/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent transition-all text-sm"
                >
                    <ArrowPathIcon className="text-lg" />
                    Participate in Ranking
                </button>
            )}
            <button
                onClick={onStartNew}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 font-semibold text-white bg-brand-accent rounded-lg shadow-md hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent transition-all text-sm"
            >
                <PlusIcon className="text-lg" />
                Start New Decision
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            {renderChart("Ranked Options", optionScores)}
            {renderChart("Ranked Criteria", criteriaScores)}
            {renderAffinityMatrix()}
        </div>
       
        <div className="bg-transparent p-6 sm:p-8 rounded-xl border border-slate-700 self-start print:border-gray-300 print:shadow-none">
            <h3 className="text-xl font-semibold text-white mb-4 print:text-black">Participants</h3>
            <p className="text-sm text-slate-400 mb-6 print:text-gray-600">{decision.rankings.length} total submission(s).</p>
            {participants.length > 0 ? (
                <ul className="space-y-3">
                    {participants.map((name, index) => (
                        <li key={index} className="flex items-center gap-3 text-sm">
                            <span className="flex items-center justify-center h-8 w-8 rounded-full bg-slate-700 text-slate-300 font-semibold print:bg-gray-200 print:text-gray-800">
                                {name.charAt(0).toUpperCase()}
                            </span>
                            <span className="text-slate-300 print:text-gray-800">{name}</span>
                        </li>
                    ))}
                </ul>
            ) : (
                 <p className="text-sm text-slate-500 italic print:text-gray-500">No one has participated yet.</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default DecisionResults;
