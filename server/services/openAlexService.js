import axios from "axios";

export const fetchOpenAlex = async (queries) => {
  try {
    const uniqueQueries = [...new Set(queries)].slice(0, 3);
    const allResults = await Promise.all(
      uniqueQueries.map(async (q) => {
        try {
          const res = await axios.get(
            "https://api.openalex.org/works",
            {
              params: {
                search: q,
                "per-page": 30, // Get deep candidate pool
                sort: "relevance_score:desc"
              },
              timeout: 15000
            }
          );

          return res.data.results.map(item => {
            let authors = "";
            if (item.authorships && item.authorships.length > 0) {
                 authors = item.authorships.slice(0, 3).map(a => a.author?.display_name).join(", ");
                 if (item.authorships.length > 3) authors += " et al.";
            }

            return {
              id: item.id,
              title: item.title?.replace(/<[^>]+>/g, '') || "Untitled", // strip potential html
              year: item.publication_year,
              authors: authors,
              source: "OpenAlex",
              url: item.doi || item.id,
              // Note: OpenAlex abstract is inverted index, not reconstructing to save time/complexity, 
              // the title and authors will serve well for LLM summary.
              abstract: ""
            };
          });

        } catch (err) {
          console.error("OpenAlex error:", err.message);
          return [];
        }
      })
    );

    // Deduplicate
    const flattened = allResults.flat();
    const map = new Map();
    for (const p of flattened) {
      if (p.id && !map.has(p.id)) {
        map.set(p.id, p);
      }
    }
    return Array.from(map.values());

  } catch (error) {
    console.error("OpenAlex Fatal:", error.message);
    return [];
  }
};