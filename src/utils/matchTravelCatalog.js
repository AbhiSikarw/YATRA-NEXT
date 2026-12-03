const EXPERIENCE_KEYWORDS = {
  'Mountain & Valley': [
    'himalayan',
    'ladakh',
    'leh',
    'spiti',
    'darjeeling',
    'sikkim',
    'meghalaya',
    'hills',
    'mountain',
    'valley',
    'coorg',
  ],
  'Heritage & Culture': [
    'heritage',
    'udaipur',
    'jaipur',
    'jaisalmer',
    'hampi',
    'varanasi',
    'mahabalipuram',
    'fort',
    'palace',
    'temple',
    'ghats',
  ],
  'Backwaters & Coast': [
    'backwaters',
    'alleppey',
    'kochi',
    'coast',
    'coastal',
    'beach',
    'kerala',
    'mahabalipuram',
    'river',
  ],
  'Wellness & Retreat': [
    'rishikesh',
    'retreat',
    'yoga',
    'quiet',
    'coorg',
    'munnar',
    'alleppey',
    'tea',
  ],
};

function tokenizeQuery(input) {
  return input
    .toLowerCase()
    .split(/[\s,&/–-]+/)
    .map((word) => word.trim())
    .filter((word) => word.length >= 2 && word !== 'and' && word !== 'india');
}

function scoreMatch(haystack, queryTokens, tripType) {
  const text = haystack.toLowerCase();
  let score = 0;

  for (const token of queryTokens) {
    if (text.includes(token)) {
      score += 2;
    }
  }

  if (score === 0) {
    return 0;
  }

  if (tripType && tripType !== 'All Experiences') {
    const expKeywords = EXPERIENCE_KEYWORDS[tripType] || [];
    const hasExperienceMatch = expKeywords.some((kw) => text.includes(kw));
    if (hasExperienceMatch) {
      score += 1;
    }
  }

  return score;
}

export function matchTravelCatalog(criteria, destinations = [], packages = []) {
  const queryTokens = tokenizeQuery(criteria?.destination || '');
  const tripType = criteria?.tripType || 'All Experiences';

  if (queryTokens.length === 0) {
    return { matchedPackages: [], matchedDestinations: [] };
  }

  const matchedPackages = packages
    .map((pkg) => {
      const text = `${pkg.title} ${pkg.category} ${pkg.route} ${pkg.searchLabel} ${pkg.summary}`;
      return { item: pkg, score: scoreMatch(text, queryTokens, tripType) };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.item);

  const matchedDestinations = destinations
    .map((dest) => {
      const text = `${dest.name} ${dest.state} ${dest.region} ${dest.searchLabel} ${dest.description} ${dest.details?.overview || ''}`;
      return { item: dest, score: scoreMatch(text, queryTokens, tripType) };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.item);

  return { matchedPackages, matchedDestinations };
}
