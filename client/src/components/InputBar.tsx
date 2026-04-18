import { useState } from "react";
import { sendQuery } from "../services/api";
import { useStore } from "../store/useStore";
import {  ArrowUp } from "lucide-react";

const InputBar = () => {
  const [query, setQuery] = useState("");
  const [disease, setDisease] = useState("");

  const { addMessage, setData, setLoading } = useStore();

  const handleSend = async () => {
    if (!query) return;

    addMessage({ role: "user", text: query });
    setLoading(true);

    try {
      const res = await sendQuery({ query, disease });

      const isOverviewBad = !res.overview || res.overview === "Could not generate overview." || res.overview.startsWith("Basic overview");
      const fullText = isOverviewBad ? res.insights : `${res.overview}\n\n${res.insights}`;
      const chatText = fullText.replace(/Condition Overview:|Research Insights:|Clinical Trials:/gi, "").trim();

      addMessage({
        role: "assistant",
        text: chatText || "I've retrieved the latest clinical data. Review the insights in the right panel!",
      });

      setData(res);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
    setQuery("");
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
      <div className="w-full bg-white rounded-3xl border border-gray-200 shadow-sm p-3 focus-within:ring-2 focus-within:ring-green-100 transition-all">
        <div className="px-2 mb-1">
          <input
            placeholder="Disease context"
            className="w-full bg-transparent outline-none text-xs text-gray-400 font-medium placeholder-gray-300"
            value={disease}
            onChange={(e) => setDisease(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
        </div>
        
        <div className="px-2 flex items-center">
          <input
            placeholder="How can AIMedic help you today?"
            className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-400 text-base py-1"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
        </div>
        
        <div className="flex justify-between items-center px-2 mt-3">
          <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold">
            AIMedic 3.5 Smart
            <span className="bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded flex items-center text-[10px]">
              Beta
            </span>
          </div>
          
          <div className="flex items-center gap-3 text-gray-400">
            <button
              onClick={handleSend}
              disabled={!query}
              className={`p-1.5 rounded-full transition-all ${
                query ? "bg-black text-white hover:bg-gray-800" : "bg-gray-200 text-gray-400"
              }`}
            >
              <ArrowUp size={18} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex w-full justify-between items-center mt-3 px-4 text-xs text-gray-400">
        <div>AIMedic can make mistakes. Please double-check responses.</div>
        <div>Use <kbd className="font-sans">shift + return</kbd> for new line</div>
      </div>
    </div>
  );
};

export default InputBar;