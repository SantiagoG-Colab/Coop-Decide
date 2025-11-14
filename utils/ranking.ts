
import { Criterion, Pair } from '../types';

export const generatePairs = (criteria: Criterion[]): Pair[] => {
  const pairs: Pair[] = [];
  for (let i = 0; i < criteria.length; i++) {
    for (let j = i + 1; j < criteria.length; j++) {
      pairs.push([criteria[i], criteria[j]]);
    }
  }
  return pairs;
};
