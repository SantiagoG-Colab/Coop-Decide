

import React, { useState, useMemo } from 'react';
import { Decision, UserRanking, User } from '../types';
import { CheckCircleIcon } from './icons';

interface PairwiseRankingProps {
  decision: Decision;
  user: User;
  onRankingComplete: (ranking: UserRanking) => void;
}

const PairwiseRanking: React.FC<PairwiseRankingProps> = ({ decision, user, onRankingComplete }) => {
  const [currentPairIndex, setCurrentPairIndex] = useState(0);
  const [votes, setVotes] = useState<{ [key: string]: number }>(() =>
    decision.criteria.reduce((acc, crit) => ({ ...acc, [crit]: 0 }), {})
  );

  const currentPair = useMemo(() => {
    const pair = decision.pairs[currentPairIndex];
    if (!pair) return null;
    // Randomize which criterion appears on the left vs. right to avoid bias.
    return Math.random() < 0.5 ? pair : [pair[1], pair[0]];
  }, [decision.pairs, currentPairIndex]);

  const handleVote = (selectedCriterion: string) => {
    // Find the original, un-randomized pair to ensure votes are counted correctly
    const originalPair = decision.pairs[currentPairIndex];
    const otherCriterion = originalPair.find(c => c !== selectedCriterion)!;

    if (currentPairIndex < decision.pairs.length - 1) {
       // Only the selected criterion gets a vote
      setVotes(prev => ({ ...prev, [selectedCriterion]: prev[selectedCriterion] + 1 }));
      setCurrentPairIndex(prev => prev + 1);
    } else {
      const finalRanking: UserRanking = {
        userId: user.id,
        userName: user.name,
        votes: { ...votes, [selectedCriterion]: votes[selectedCriterion] + 1 },
      };
      onRankingComplete(finalRanking);
    }
  };

  const progressPercentage = (currentPairIndex / decision.pairs.length) * 100;

  return (
    <div className="max-w-4xl mx-auto text-center">
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Pairwise Ranking</h2>
        <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">
          For each pair, select the criterion that is more important for the decision: <span className="font-semibold text-brand-accent">{`"${decision.title}"`}</span>.
        </p>
      </div>

      <div className="mb-6">
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div
            className="bg-brand-accent h-2.5 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p className="text-sm text-slate-400 mt-2">
          {currentPairIndex} of {decision.pairs.length} pairs completed
        </p>
      </div>

      {currentPair ? (
        <div className="flex items-stretch justify-center gap-2 md:gap-6">
          <button
            onClick={() => handleVote(currentPair[0])}
            className="group flex-1 p-6 md:p-8 text-center bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl border border-slate-700 hover:border-brand-accent transform hover:-translate-y-1 transition-all duration-300"
          >
            <p className="text-xl md:text-2xl font-semibold text-white">{currentPair[0]}</p>
          </button>
          <div className="flex items-center justify-center px-2 md:px-4">
            <span className="text-slate-400 font-bold">vs.</span>
          </div>
          <button
            onClick={() => handleVote(currentPair[1])}
            className="group flex-1 p-6 md:p-8 text-center bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl border border-slate-700 hover:border-brand-accent transform hover:-translate-y-1 transition-all duration-300"
          >
            <p className="text-xl md:text-2xl font-semibold text-white">{currentPair[1]}</p>
          </button>
        </div>
      ) : (
         <div className="text-center p-8 bg-slate-800 text-white rounded-lg shadow-md">
            <CheckCircleIcon className="h-12 w-12 text-green-500 mx-auto mb-4"/>
            <h3 className="text-2xl font-bold">Ranking Complete!</h3>
            <p className="text-slate-300 mt-2">Aggregating results...</p>
        </div>
      )}
    </div>
  );
};

export default PairwiseRanking;
