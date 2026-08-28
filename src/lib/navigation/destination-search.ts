import type { Destination } from "./types";

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function levenshtein(a: string, b: string) {
  const matrix = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost,
      );
    }
  }

  return matrix[a.length][b.length];
}

export function findDestinationMatches(destinations: Destination[], query: string) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) {
    return destinations;
  }

  return [...destinations]
    .map((destination) => {
      const values = [destination.name, destination.category, ...destination.searchableAliases].filter(Boolean);
      const matchScore = values.reduce((best, value) => {
        const normalizedValue = normalize(value);
        if (!normalizedValue) return best;

        if (normalizedValue === normalizedQuery) return Math.min(best, 0);
        if (normalizedValue.includes(normalizedQuery)) return Math.min(best, 2);
        return Math.min(best, levenshtein(normalizedValue, normalizedQuery));
      }, Number.POSITIVE_INFINITY);

      return {
        destination,
        score: matchScore,
      };
    })
    .filter(({ score }) => Number.isFinite(score))
    .sort((a, b) => a.score - b.score)
    .map(({ destination }) => destination);
}
