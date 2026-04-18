import { Sparkles, FileText, BrainCircuit, PenSquare, RefreshCw, LogOut } from "lucide-react";
import ChatBox from "../components/ChatBox";
import InputBar from "../components/InputBar";
import ResearchCard from "../components/ResearchCard";
import TrialCard from "../components/TrialCard";
import { useStore } from "../store/useStore";
import { useAuthStore } from "../store/useAuthStore";

import { sendQuery } from "../services/api";

const ChatPage = () => {
    const { data, messages, addMessage, setData, setLoading } = useStore();
    const { user, logout } = useAuthStore();

    const isLanding = messages.length === 0;

    const handleCardClick = async (text: string) => {
        addMessage({ role: "user", text });
        setLoading(true);
        try {
            const res = await sendQuery({ query: text, disease: "General" });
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
    };

    if (isLanding) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-[#f6fdfa] to-[#ffffff] flex flex-col font-sans">
                {/* Header Navbar */}
                <header className="flex justify-between items-center px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-800 font-semibold text-lg">
                        <div className="p-1.5 bg-gray-100 rounded-md shadow-sm">
                           <BrainCircuit size={20} className="text-gray-700" />
                        </div>
                        CuraLink AI
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-600">{user?.name}</span>
                        <div onClick={logout} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-700 cursor-pointer hover:bg-red-50 hover:text-red-500 transition-colors" title="Logout">
                            <LogOut size={16} />
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 flex flex-col items-center justify-center px-4 -mt-16">
                    {/* Glowing Sphere */}
                    <div className="relative mb-6">
                        <div className="absolute inset-0 bg-green-400 blur-2xl opacity-40 rounded-full h-16 w-16 mx-auto"></div>
                        <div className="relative h-16 w-16 rounded-full bg-gradient-to-b from-green-300 to-green-500 shadow-lg border border-green-200/50"></div>
                    </div>

                    {/* Greeting */}
                    <h1 className="text-3xl font-medium text-gray-900 mb-1">
                        Good evening, {user?.name?.split(' ')[0] || 'User'}
                    </h1>
                    <h2 className="text-3xl font-medium text-gray-900 mb-4">
                        Can I help you with anything?
                    </h2>
                    <p className="text-gray-500 text-sm mb-12">
                        Choose a prompt below or write your own to start chatting with AIMedic
                    </p>

                    {/* Action Cards */}
                    <div className="flex flex-wrap justify-center gap-3 max-w-4xl mb-6">
                        <ActionCard onClick={() => handleCardClick("Latest breakthroughs in Alzheimer's disease")} icon={<Sparkles size={16} />} text="Latest breakthroughs in Alzheimer's disease" />
                        <ActionCard onClick={() => handleCardClick("Find recruiting clinical trials for lung cancer")} icon={<BrainCircuit size={16} />} text="Find recruiting clinical trials for lung cancer" />
                        <ActionCard onClick={() => handleCardClick("Current treatment options for Type 2 Diabetes")} icon={<PenSquare size={16} />} text="Current treatment options for Type 2 Diabetes" />
                        <ActionCard onClick={() => handleCardClick("Summarize recent studies on mRNA vaccines")} icon={<FileText size={16} />} text="Summarize recent studies on mRNA vaccines" />
                    </div>
                    
                    <button className="flex items-center gap-2 text-gray-500 text-xs font-semibold hover:text-gray-800 transition-colors mb-12">
                        <RefreshCw size={14} /> Refresh prompts
                    </button>

                    {/* Input Bar */}
                    <div className="w-full absolute bottom-8 left-0 px-4">
                        <InputBar />
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-white font-sans text-gray-800">
            {/* LEFT (Chat) */}
            <div className="w-1/2 flex flex-col border-r border-gray-100 relative">
                {/* Header Navbar */}
                <header className="flex justify-between items-center px-4 py-3 border-b border-gray-100 bg-white">
                    <div className="flex items-center gap-2 text-gray-800 font-semibold">
                        <div className="p-1.5 bg-gray-100 rounded-md">
                           <BrainCircuit size={18} className="text-gray-700" />
                        </div>
                        CuraLink AI
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gray-600">{user?.name}</span>
                        <div onClick={logout} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-700 cursor-pointer hover:bg-red-50 hover:text-red-500 transition-colors" title="Logout">
                            <LogOut size={16} />
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-auto bg-gray-50/50">
                    <ChatBox />
                    {/* Add spacer at bottom for input bar */}
                    <div className="h-36"></div>
                </div>
                
                {/* Fixed Input at bottom */}
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent">
                    <InputBar />
                </div>
            </div>

            {/* RIGHT (Insights) */}
            <div className="w-1/2 p-6 overflow-y-auto bg-[#f9fafb]">
                {data && (
                    <div className="max-w-2xl mx-auto space-y-8 mt-4 pb-20">
                        <section>
                            <h2 className="text-xl font-semibold mb-3 text-gray-800 flex items-center gap-2">
                                <Sparkles size={20} className="text-blue-500" /> Condition Overview
                            </h2>
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
                                {data.overview || "Overview not provided."}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-semibold mb-3 text-gray-800 flex items-center gap-2">
                                <BrainCircuit size={20} className="text-purple-500" /> Research Insights
                            </h2>
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
                                {data.insights ? data.insights.replace(/Condition Overview:[\s\S]*?(Research Insights:)/i, "").replace(/Clinical Trials:[\s\S]*/i, "").trim() : "Insights not provided."}
                            </div>
                        </section>

                        {data.clinical_trials && data.clinical_trials.trim().length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold mb-3 text-gray-800 flex items-center gap-2">
                                    <FileText size={20} className="text-green-500" /> Trials Synthesis
                                </h2>
                                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
                                    {data.clinical_trials.replace(/Clinical Trials:/i, "").trim()}
                                </div>
                            </section>
                        )}

                        {data?.trials?.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold mb-3 text-gray-800 flex items-center gap-2">
                                    <FileText size={20} className="text-green-500" /> Clinical Trials (Data)
                                </h2>
                                <div className="space-y-3">
                                    {data.trials.map((t, i) => (
                                        <TrialCard key={i} trial={t} />
                                    ))}
                                </div>
                            </section>
                        )}

                        {data?.sources?.length > 0 && (
                            <section>
                                <h2 className="text-xl font-semibold mb-3 text-gray-800 flex items-center gap-2">
                                    <BrainCircuit size={20} className="text-indigo-500" /> Research Papers (Sources)
                                </h2>
                                <div className="space-y-3">
                                    {data.sources.map((p, i) => (
                                        <ResearchCard key={i} paper={p} />
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

const ActionCard = ({ icon, text, onClick }: { icon: React.ReactNode, text: string, onClick?: () => void }) => (
    <button onClick={onClick} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-gray-50 border border-transparent shadow-sm hover:border-gray-200 transition-all text-sm font-medium text-gray-700 cursor-pointer">
        {icon}
        {text}
    </button>
);

export default ChatPage;
