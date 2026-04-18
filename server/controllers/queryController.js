import { expandQuery } from "../services/queryExpansion.js";
import { fetchOpenAlex } from "../services/openAlexService.js";
import { fetchPubMed } from "../services/pubmedService.js";
import { fetchTrials } from "../services/trialsService.js";
import { rankResults } from "../services/rankingService.js";
import { generateLLMResponse } from "../services/llmService.js";
import Cache from "../models/cacheModel.js";
import Chat from "../models/chatModel.js";
import Context from "../models/contextModel.js";

export const handleQuery = async (req, res) => {
  try {
    const { query, disease } = req.body;
    const userId = req.user._id.toString();

    // ✅ DB CONTEXT (History) - SAFE
    let history = [];
    try {
        let userContext = await Context.findOne({ userId });
        history = userContext ? userContext.history.slice(-3) : []; 
    } catch (dbErr) {
        console.error("DB Context Error (Atlas Whitelist?):", dbErr.message);
    }

    // ✅ QUERY EXPANSION
    const queries = await expandQuery(query, disease, history);
    console.log("Expanded Queries:", queries);

    // ✅ SAFE API CALLS
    const results = await Promise.allSettled([
      fetchOpenAlex(queries),
      fetchPubMed(queries),
      fetchTrials(disease, queries)
    ]);

    const openAlexData = results[0].status === "fulfilled" ? results[0].value : [];
    const pubmedData = results[1].status === "fulfilled" ? results[1].value : [];
    const trialsData = results[2].status === "fulfilled" ? results[2].value : [];

    console.log(`Found ${openAlexData.length} OpenAlex, ${pubmedData.length} PubMed, ${trialsData.length} Trials`);

    // ✅ COMBINE + RANK
    let combined = [...openAlexData, ...pubmedData];
    let ranked = rankResults(combined, query, disease);

    const topPapers = ranked.slice(0, 8);
    const topTrials = trialsData.slice(0, 5);

    // ✅ LLM SYNTHESIS
    const finalResponse = await generateLLMResponse({
      query,
      disease,
      history,
      papers: topPapers,
      trials: topTrials
    });

    // ✅ SAVE CHAT & CONTEXT - SAFE
    try {
        await Chat.create({
          userId,
          query,
          disease,
          response: finalResponse
        });

        await Context.findOneAndUpdate(
          { userId },
          {
            lastDisease: disease,
            lastQuery: query,
            $push: { history: { query } }
          },
          { upsert: true }
        );
    } catch (saveErr) {
         console.error("Could not save to DB, but generated response successfully.");
    }

    res.json(finalResponse);

  } catch (error) {
    console.error("Controller Error:", error.message);
    res.status(500).json({ error: "Server Error", details: error.message });
  }
};