export enum AppState {
  HOME = 'HOME',
  SETUP = 'SETUP',
  OPTIONS_SETUP = 'OPTIONS_SETUP',
  CRITERIA_SETUP = 'CRITERIA_SETUP',
  AFFINITY_GRID = 'AFFINITY_GRID',
  RANKING = 'RANKING',
  RESULTS = 'RESULTS',
}

export enum Complexity {
    LOW = 'Low',
    MEDIUM = 'Medium',
    HIGH = 'High',
}

export enum Affinity {
  HIGH = 'High',
  NEUTRAL = 'Neutral',
  LOW = 'Low',
}

export interface User {
  id: string;
  name: string;
}

export type Option = string;
export type Criterion = string;

export type Pair = [Criterion, Criterion];

export type UserRanking = {
  userId: string;
  userName: string;
  votes: { [criterion: string]: number };
};

export type AffinityGrid = {
  [option: string]: {
    [criterion: string]: Affinity;
  };
};

export interface Decision {
  id: string;
  title: string;
  context: string;
  options: Option[];
  criteria: Criterion[];
  affinityGrid: AffinityGrid | null;
  pairs: Pair[];
  rankings: UserRanking[];
}
