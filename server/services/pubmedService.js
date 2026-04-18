import axios from "axios";
import xml2js from "xml2js";

export const fetchPubMed = async (queries) => {
  try {
    const parser = new xml2js.Parser();
    const allResults = [];

    // Run sequentially to prevent PubMed HTTP 429 Error (Too Many Requests! Max 3/sec)
    for (const q of queries) {
        try {
          // Step 1: Search
          const search = await axios.get(
            `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(q)}&retmax=15&sort=pub+date&retmode=json`,
            { timeout: 30000 }
          );

          const ids = search.data.esearchresult?.idlist;
          if (!ids || ids.length === 0) continue;

          // Step 2: Fetch details
          const detailsXml = await axios.get(
            `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${ids.join(",")}&retmode=xml`,
            { timeout: 30000 }
          );

          const result = await parser.parseStringPromise(detailsXml.data);
          const articles = result.PubmedArticleSet?.PubmedArticle || [];

          const processed = articles.map(article => {
            const medlineCitation = article.MedlineCitation?.[0];
            const pmid = medlineCitation?.PMID?.[0]?._;
            const articleData = medlineCitation?.Article?.[0];
            
            const title = articleData?.ArticleTitle?.[0] || 'Unknown Title';
            const year = articleData?.Journal?.[0]?.JournalIssue?.[0]?.PubDate?.[0]?.Year?.[0] || '';
            const abstractObj = articleData?.Abstract?.[0]?.AbstractText;
            const abstract = abstractObj ? (Array.isArray(abstractObj) ? abstractObj.map(a => a._ || a).join(" ") : abstractObj._ || abstractObj) : "";
            
            let authorsNames = "";
            const authorsList = articleData?.AuthorList?.[0]?.Author;
            if (authorsList) {
                authorsNames = authorsList.slice(0, 3).map(a => `${a.LastName?.[0] || ''} ${a.ForeName?.[0] || ''}`.trim()).join(", ") + (authorsList.length > 3 ? " et al." : "");
            }

            return {
              id: pmid,
              title,
              year,
              abstract: typeof abstract === "string" ? abstract.substring(0, 500) : "",
              authors: authorsNames,
              source: "PubMed",
              url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`
            };
          });

          allResults.push(...processed);
          
          // Wait 400ms before doing the next query to avoid 429s safely
          await new Promise(resolve => setTimeout(resolve, 400));
        } catch (err) {
          console.error("PubMed error:", err.message);
        }
    }

    // Deduplicate
    const flattened = allResults.flat();
    const map = new Map();
    for (const p of flattened) {
      if (p.title && !map.has(p.title)) {
        map.set(p.title, p);
      }
    }
    return Array.from(map.values());

  } catch (error) {
    console.error("PubMed Fatal:", error.message);
    return [];
  }
};