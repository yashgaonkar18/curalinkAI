export const rankResults = (data, userQuery, disease) => {
  // Simple BM25-like heuristic ranking
  const terms = `${userQuery} ${disease}`.toLowerCase().split(/\s+/).filter(t => t.length > 2);

  return data.map(item => {
    let score = 0;
    const textToSearch = `${item.title || ''} ${item.abstract || ''}`.toLowerCase();
    
    // Keyword matching
    for (const term of terms) {
        if (textToSearch.includes(term)) {
            score += 10;
        }
    }
    
    // Recency boost
    if (item.year) {
        const currentYear = new Date().getFullYear();
        const yearDiff = currentYear - parseInt(item.year, 10);
        if (yearDiff >= 0 && yearDiff < 20) { // boost max 20 years
            score += (20 - yearDiff) * 0.5;
        }
    }

    return {
      ...item,
      score
    };
  }).sort((a, b) => b.score - a.score); // highest score first
};