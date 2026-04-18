import axios from "axios";

export const generateLLMResponse = async (context) => {
  const smallPapers = context.papers.slice(0, 6);
  const smallTrials = context.trials.slice(0, 3);
  const prompt = `Instruct: You are an expert medical AI. Answer the user's query directly using ONLY the provided research. DO NOT write conversational filler like "Sure!" or "Here is".

Query: ${context.query}
Disease Context: ${context.disease}

Research Context:
${smallPapers.map((p, i) => `[${i+1}] Title: ${p.title}\nAbstract: ${p.abstract}`).join("\n\n")}

Provide the response strictly in this exact format:

Overview:
[Write a bold 2-sentence medical summary answering the query]

Insights:
[Write 3 highly synthesized, thematic bullet points extracting core findings across the papers. Do not just list titles. Use inline citations like [1].]

Output:
Overview:`;

  try {
    const res = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "phi",   
        prompt,
        stream: false
      },
      { timeout: 180000 } // 3 minutes timeout to heavily prevent failures on standard machines without GPUs
    );

    // Because we pre-filled "Overview:" in the prompt, the model's response won't include it.
    // We manually prepend it here so the regex parser catches it flawlessly.
    const raw = "Overview:\n" + res.data.response;

    // Robust parsing for unpredictable LLM outputs
    const overviewMatch = raw.match(/(?:Condition )?Overview\s*:?\s*([\s\S]*?)(?:Research )?Insights?\\?s*:?/i);
    const insightsMatch = raw.match(/(?:Research )?Insights?\\?s*:?\s*([\s\S]*?)(?:Clinical Trials?:?|$)/i);
    const trialsMatch = raw.match(/Clinical Trials?\s*:?\s*([\s\S]*)/i);

    let overviewText = overviewMatch ? overviewMatch[1].trim() : "";
    let insightsText = insightsMatch ? insightsMatch[1].trim() : "";
    let trialsText = trialsMatch ? trialsMatch[1].trim() : "";

    // Fallback if LLM ignored headers completely
    if (!overviewText && !insightsText) {
        const paragraphs = raw.split(/\n\s*\n/).filter(p => p.trim().length > 20);
        if (paragraphs.length >= 2) {
            overviewText = paragraphs.shift(); // First big chunk is overview
            insightsText = paragraphs.join("\n\n"); // Rest is insights
        } else {
            overviewText = "See insights below.";
            insightsText = raw;
        }
    }

    return {
      overview: overviewText,
      insights: insightsText,
      clinical_trials: trialsText,
      trials: context.trials,
      sources: context.papers
    };

  } catch (error) {
    if (error.code === 'ECONNABORTED') {
         console.error("LLM Error: Connection Timed Out. Your LLM took longer than 3 minutes to respond.");
    } else {
         console.error("LLM Error:", error.response?.data || error.message);
    }
    
    return {
      overview: `Basic overview for ${context.disease}`,
      insights: "LLM synthesis unavailable. Please review the sources directly.",
      clinical_trials: "See trials below.",
      trials: context.trials,
      sources: context.papers
    };
  }
};