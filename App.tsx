


import React, { useState, useCallback, useEffect } from 'react';
// FIX: Import the 'AffinityGrid' type to resolve the 'Cannot find name' error.
import { Decision, AppState, UserRanking, User, Option, Criterion, Affinity, Pair, AffinityGrid } from './types';
import DecisionSetup from './components/DecisionSetup';
import OptionsSetup from './components/OptionsSetup';
import CriteriaSetup from './components/CriteriaSetup';
import AffinityGridSetup from './components/AffinityGridSetup';
import PairwiseRanking from './components/PairwiseRanking';
import DecisionResults from './components/DecisionResults';
import Home from './components/Home';
import { generatePairs } from './utils/ranking';
import { CoLabLogo, CoLabLogomark, PlusIcon, ResultsIcon, LightBulbIcon } from './components/icons';
import useLocalStorage from './hooks/useLocalStorage';
import Auth from './components/Auth';
import LoginPrompt from './components/LoginPrompt';
import LoginModal from './components/LoginModal';

const exampleCriteria: Criterion[] = [
    'Improve overall office productivity',
    'Enhance daily employee comfort',
    'Address a direct, functional need',
    'Provide a long-overdue employee benefit',
    'Minimize operational disruptions',
    'Maximize immediate employee morale boost',
    'Represent a sound long-term investment'
];

const exampleDecision: Decision = {
    id: 'example-office-surplus',
    title: "Spend the Dunder Mifflin Surplus",
    context: "The Scranton branch has a $4,300 budget surplus that must be spent by the end of the day. The office is divided: some want a new, reliable copier, while others want new, comfortable office chairs for everyone.",
    options: [
        'A new, high-quality copier',
        'New, ergonomic office chairs for everyone'
    ],
    criteria: exampleCriteria,
    pairs: generatePairs(exampleCriteria),
    affinityGrid: {
        'A new, high-quality copier': {
            'Improve overall office productivity': Affinity.HIGH,
            'Enhance daily employee comfort': Affinity.LOW,
            'Address a direct, functional need': Affinity.HIGH,
            'Provide a long-overdue employee benefit': Affinity.LOW,
            'Minimize operational disruptions': Affinity.HIGH,
            'Maximize immediate employee morale boost': Affinity.LOW,
            'Represent a sound long-term investment': Affinity.HIGH,
        },
        'New, ergonomic office chairs for everyone': {
            'Improve overall office productivity': Affinity.LOW,
            'Enhance daily employee comfort': Affinity.HIGH,
            'Address a direct, functional need': Affinity.LOW,
            'Provide a long-overdue employee benefit': Affinity.HIGH,
            'Minimize operational disruptions': Affinity.NEUTRAL,
            'Maximize immediate employee morale boost': Affinity.HIGH,
            'Represent a sound long-term investment': Affinity.NEUTRAL,
        }
    },
    rankings: [
        {
            userId: 'user-oscar',
            userName: 'Oscar Martinez',
            votes: {
                'Improve overall office productivity': 6,
                'Enhance daily employee comfort': 2,
                'Address a direct, functional need': 5,
                'Provide a long-overdue employee benefit': 1,
                'Minimize operational disruptions': 4,
                'Maximize immediate employee morale boost': 0,
                'Represent a sound long-term investment': 3,
            }
        },
        {
            userId: 'user-pam',
            userName: 'Pam Beesly',
            votes: {
                'Improve overall office productivity': 3,
                'Enhance daily employee comfort': 6,
                'Address a direct, functional need': 2,
                'Provide a long-overdue employee benefit': 5,
                'Minimize operational disruptions': 1,
                'Maximize immediate employee morale boost': 4,
                'Represent a sound long-term investment': 0,
            }
        },
        {
            userId: 'user-stanley',
            userName: 'Stanley Hudson',
            votes: {
                'Improve overall office productivity': 5,
                'Enhance daily employee comfort': 6,
                'Address a direct, functional need': 4,
                'Provide a long-overdue employee benefit': 3,
                'Minimize operational disruptions': 2,
                'Maximize immediate employee morale boost': 1,
                'Represent a sound long-term investment': 0,
            }
        },
        {
            userId: 'user-jim',
            userName: 'Jim Halpert',
            votes: {
                'Improve overall office productivity': 6,
                'Enhance daily employee comfort': 2,
                'Address a direct, functional need': 5,
                'Provide a long-overdue employee benefit': 1,
                'Minimize operational disruptions': 4,
                'Maximize immediate employee morale boost': 0,
                'Represent a sound long-term investment': 3,
            }
        }
    ]
};


const App: React.FC = () => {
  const [decisions, setDecisions] = useLocalStorage<Decision[]>('decisions', []);
  const [activeDecisionId, setActiveDecisionId] = useLocalStorage<string | null>('activeDecisionId', null);
  const [appState, setAppState] = useLocalStorage<AppState>('appState', AppState.HOME);
  const [user, setUser] = useLocalStorage<User | null>('user', null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  useEffect(() => {
    const hash = window.location.hash;
    const match = hash.match(/^#\/decision\/(.+)$/);

    if (match) {
        const decisionIdFromUrl = match[1];
        if (decisions.some(d => d.id === decisionIdFromUrl)) {
            if (activeDecisionId !== decisionIdFromUrl || appState !== AppState.RESULTS) {
                setActiveDecisionId(decisionIdFromUrl);
                setAppState(AppState.RESULTS);
            }
        } else {
            console.warn(`Decision with ID ${decisionIdFromUrl} not found.`);
            window.location.hash = '';
            setActiveDecisionId(null);
            setAppState(AppState.HOME);
        }
    }
  }, []); // Run only on initial mount to handle deep links

  const handleLogin = () => {
    setIsLoginModalOpen(true);
  };
  
  const handleConfirmLogin = (name: string) => {
    if (name.trim()) {
        setUser({ id: `user-${Date.now()}-${Math.random()}`, name: name.trim() });
        setIsLoginModalOpen(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
  };
  
  const handleCloseLoginModal = () => {
    setIsLoginModalOpen(false);
  };

  const handleDecisionDefined = (id: string, title: string, context: string, options: Option[], criteria: Criterion[]) => {
    const newDecision: Decision = {
      id,
      title,
      context,
      options,
      criteria,
      affinityGrid: null,
      pairs: [], // Will be generated after criteria are confirmed
      rankings: [],
    };
    setDecisions(prev => [...prev, newDecision]);
    setActiveDecisionId(id);
    setAppState(AppState.OPTIONS_SETUP);
  };
  
  const handleOptionsConfirmed = (options: Option[]) => {
     if (!activeDecisionId) return;
     setDecisions(prev => prev.map(d => d.id === activeDecisionId ? { ...d, options } : d));
     setAppState(AppState.CRITERIA_SETUP);
  };
  
  const handleCriteriaConfirmed = (criteria: Criterion[]) => {
    if (!activeDecisionId) return;
    setDecisions(prev => prev.map(d => d.id === activeDecisionId ? { ...d, criteria, pairs: generatePairs(criteria) } : d));
    setAppState(AppState.AFFINITY_GRID);
  };

  const handleAffinityGridSaved = (grid: AffinityGrid) => {
    if (!activeDecisionId) return;
    setDecisions(prev => prev.map(d => d.id === activeDecisionId ? { ...d, affinityGrid: grid } : d));
    setAppState(AppState.RANKING);
  };

  const handleRankingCompleted = (ranking: UserRanking) => {
    if (!activeDecisionId) return;

    setDecisions(prev =>
      prev.map(d =>
        d.id === activeDecisionId ? { ...d, rankings: [...d.rankings, ranking] } : d
      )
    );
    setAppState(AppState.RESULTS);
    window.location.hash = `#/decision/${activeDecisionId}`;
  };
  
  const handleSelectDecision = (id: string) => {
    setActiveDecisionId(id);
    setAppState(AppState.RESULTS);
    window.location.hash = `#/decision/${id}`;
  };

  const handleNavigateHome = () => {
    setActiveDecisionId(null);
    setAppState(AppState.HOME);
    window.location.hash = '';
  };

  const handleStartNewDecision = () => {
    setActiveDecisionId(null);
    setAppState(AppState.SETUP);
    window.location.hash = '';
  };

  const handleStartRanking = () => {
    setAppState(AppState.RANKING);
  };

  const handleSelectExample = useCallback(() => {
    const exampleExists = decisions.some(d => d.id === exampleDecision.id);
    if (!exampleExists) {
        setDecisions(prev => [exampleDecision, ...prev]);
    }
    setActiveDecisionId(exampleDecision.id);
    setAppState(AppState.RESULTS);
    window.location.hash = `#/decision/${exampleDecision.id}`;
  }, [decisions, setDecisions, setActiveDecisionId, setAppState]);
  
  const activeDecision = decisions.find(d => d.id === activeDecisionId);
  const isSidebarExpanded = appState !== AppState.HOME;

  const renderContent = () => {
    if (appState === AppState.HOME) {
        return <Home 
            decisions={decisions.sort((a, b) => parseInt(b.id.split('-')[1]) - parseInt(a.id.split('-')[1]))} 
            onStartNew={handleStartNewDecision}
            onSelectDecision={handleSelectDecision}
        />;
    }

    if (appState === AppState.SETUP) {
        return <DecisionSetup onSetupComplete={handleDecisionDefined} />;
    }

    if (activeDecision) {
      switch (appState) {
        case AppState.OPTIONS_SETUP:
          return <OptionsSetup initialOptions={activeDecision.options} onComplete={handleOptionsConfirmed} />;
        case AppState.CRITERIA_SETUP:
          return <CriteriaSetup initialCriteria={activeDecision.criteria} onComplete={handleCriteriaConfirmed} />;
        case AppState.AFFINITY_GRID:
          return <AffinityGridSetup options={activeDecision.options} criteria={activeDecision.criteria} onComplete={handleAffinityGridSaved} />;
        case AppState.RANKING:
          if (user) {
            return <PairwiseRanking user={user} decision={activeDecision} onRankingComplete={handleRankingCompleted} />;
          }
          return <LoginPrompt onLogin={handleLogin} />;
        case AppState.RESULTS:
           return <DecisionResults 
            decision={activeDecision} 
            user={user}
            onStartNew={handleStartNewDecision} 
            onStartRanking={handleStartRanking}
            onLogin={handleLogin}
          />;
        default:
          // Fallback for an active decision but unknown state
          return <DecisionResults decision={activeDecision} user={user} onStartNew={handleStartNewDecision} onStartRanking={handleStartRanking} onLogin={handleLogin}/>;
      }
    }
    
    // If state requires a decision but none is active, go home.
    // FIX: This comparison is redundant because TypeScript narrows the type of `appState`
    // and knows it cannot be `HOME` at this point, which was causing the error.
    handleNavigateHome();
    return null;
  };

  return (
    <div className="min-h-screen bg-brand-dark font-sans print:bg-white">
      <div className="flex flex-col md:flex-row min-h-screen">
        <aside className={`w-full ${isSidebarExpanded ? 'md:w-72' : 'md:w-20'} bg-brand-dark text-slate-200 ${isSidebarExpanded ? 'p-6' : 'p-4'} border-b md:border-r border-slate-800 flex flex-col flex-shrink-0 transition-all duration-300 print:hidden`}>
          <div className="flex-grow">
            <button onClick={handleNavigateHome} className={`w-full flex ${isSidebarExpanded ? 'justify-start' : 'justify-center'} items-center mb-8 h-8`}>
                {isSidebarExpanded ? (
                    <CoLabLogo className="h-full" />
                ) : (
                    <CoLabLogomark className="h-full" />
                )}
            </button>

            <button
              onClick={handleStartNewDecision}
              className={`w-full flex items-center gap-2 px-4 py-2.5 mb-4 text-sm font-semibold rounded-lg transition-all duration-200 ${
                appState === AppState.SETUP ? 'bg-brand-accent text-white shadow-md' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              } ${isSidebarExpanded ? 'justify-start' : 'justify-center'}`}
            >
              <PlusIcon className="text-lg flex-shrink-0" />
              {isSidebarExpanded && <span>New Decision</span>}
            </button>

            <button
              onClick={handleSelectExample}
              className={`w-full flex items-center gap-2 px-4 py-2.5 mb-8 text-sm font-semibold rounded-lg transition-all duration-200 border border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10 ${isSidebarExpanded ? 'justify-start' : 'justify-center'}`}
            >
              <LightBulbIcon className="text-lg flex-shrink-0" />
              {isSidebarExpanded && <span>View Example</span>}
            </button>

            {isSidebarExpanded && <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">History</h2>}
            <div className="space-y-2">
              {decisions.length === 0 && isSidebarExpanded && (
                <p className="text-sm text-slate-500 italic">No decisions made yet.</p>
              )}
              {decisions.map(decision => (
                <button
                  key={decision.id}
                  onClick={() => handleSelectDecision(decision.id)}
                  title={decision.title}
                  className={`w-full text-left p-3 rounded-lg transition-colors duration-200 text-sm ${
                    activeDecisionId === decision.id && appState === AppState.RESULTS
                      ? 'bg-brand-accent text-white font-semibold'
                      : 'hover:bg-slate-800'
                  } ${isSidebarExpanded ? '' : 'flex justify-center'}`}
                >
                  <div className={`flex items-center gap-3 ${isSidebarExpanded ? '' : 'justify-center'}`}>
                    <ResultsIcon className="text-lg text-slate-400 flex-shrink-0" />
                    {isSidebarExpanded && <span className="">{decision.title}</span>}
                  </div>
                </button>
              ))}
            </div>
          </div>
          <Auth user={user} onLogin={handleLogin} onLogout={handleLogout} isExpanded={isSidebarExpanded} />
        </aside>

        <main className="flex-1 p-4 sm:p-6 md:p-10 print:p-4 print:w-full print:block">
          {renderContent()}
        </main>
      </div>
       <LoginModal 
            isOpen={isLoginModalOpen} 
            onClose={handleCloseLoginModal}
            onSubmit={handleConfirmLogin}
        />
    </div>
  );
};

export default App;