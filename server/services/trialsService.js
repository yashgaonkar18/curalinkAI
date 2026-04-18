export const fetchTrials = async (disease, queries) => {
  try {
    // We will do one broad search by disease and one by the specific query, mapping all queries to be safe but avoiding duplicates.
    // The prompt says: "https://clinicaltrials.gov/api/v2/studies?query.cond=<DISEASE>..."
    
    // We'll perform a wide search using disease and the first query as terms.
    const searchTerms = [disease, ...queries].filter(Boolean);
    const uniqueTerms = [...new Set(searchTerms)];
    
    const allTrials = await Promise.all(
      uniqueTerms.slice(0, 3).map(async (term) => {
        try {
          const res = await fetch(
            `https://clinicaltrials.gov/api/v2/studies?query.cond=${encodeURIComponent(disease)}&query.term=${encodeURIComponent(term)}&filter.overallStatus=RECRUITING&pageSize=15&format=json`
          );

          if (!res.ok) return [];
          const data = await res.json();
          if (!data.studies) return [];

          return data.studies.map(t => {
            const locs = t.protocolSection?.contactsLocationsModule?.locations || [];
            const repLoc = locs.length > 0 ? `${locs[0].city || ''}, ${locs[0].country || ''}`.trim() : "Various";

            return {
              id: t.protocolSection?.identificationModule?.nctId,
              title: t.protocolSection?.identificationModule?.briefTitle,
              status: t.protocolSection?.statusModule?.overallStatus,
              location: repLoc,
              criteria: t.protocolSection?.eligibilityModule?.eligibilityCriteria,
              source: "ClinicalTrials.gov",
              url: `https://clinicaltrials.gov/study/${t.protocolSection?.identificationModule?.nctId}`
            };
          });

        } catch (err) {
          console.error("Trials error for term:", term, err.message);
          return [];
        }
      })
    );

    // Deduplicate responses based on trial ID
    const flattened = allTrials.flat();
    const map = new Map();
    for (const t of flattened) {
      if (t.id && !map.has(t.id)) {
        map.set(t.id, t);
      }
    }
    return Array.from(map.values());

  } catch (error) {
    console.error("Trials Fatal:", error.message);
    return [];
  }
};