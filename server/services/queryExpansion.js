import axios from "axios";

export const expandQuery = async (query, disease, history = []) => {
  try {
    const prompt = `
You are a medical search query generator.
Disease: ${disease}
User Query: ${query}
Past Queries: ${history.map(h => h.query).join(" | ")}

Task: Generate 3 highly optimized search strings for medical databases (like PubMed).
Return ONLY the 3 queries separated by commas. No extra words.
`;

    const res = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "phi",
        prompt,
        stream: false
      },
      { timeout: 60000 } // 60s timeout
    );

    const raw = res.data.response;
    // Split by newlines or commas, remove numbers and quotes, and filter empty strings
    const expanded = raw
        .split(/\n|,/g)
        .map(q => q.replace(/^\d+[\.\)]\s*/, '').replace(/_/g, ' ').trim().replace(/["']/g, ''))
        .filter(q => q.length > 5);
    
    if (expanded.length > 0) {
        return expanded.slice(0, 3);
    }
  } catch (err) {
    console.error("Query Expansion LLM failed, using fallback:", err.message);
  }

  // Fallback broad searches
  return [
    `${disease} ${query}`.trim(),
    `${disease} treatment ${query}`.trim(),
    `${disease} clinical trials ${query}`.trim()
  ];
};