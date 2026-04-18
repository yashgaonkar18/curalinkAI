import { useStore } from "../store/useStore";

const ChatBox = () => {
  const { messages, loading } = useStore();

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.map((msg, i) => (
        <div
          key={i}
          className={`p-4 rounded-2xl max-w-[85%] text-sm ${
            msg.role === "user"
              ? "bg-gray-100 text-gray-800 ml-auto rounded-tr-sm"
              : "bg-white border border-gray-100 shadow-sm text-gray-800 rounded-tl-sm mr-auto"
          }`}
        >
          {msg.text}
        </div>
      ))}

      {loading && (
        <div className="flex items-center gap-2 p-3 text-sm text-gray-500 bg-transparent">
          <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      )}
    </div>
  );
};

export default ChatBox;