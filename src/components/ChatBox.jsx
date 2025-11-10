import { useState } from "react";
import { SendHorizonal } from "lucide-react";

const ChatBox = ({ onSend }) => {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    onSend(prompt);
    setPrompt("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 p-3 border-t border-gray-300 bg-white"
    >
      <input
        type="text"
        className="flex-1 p-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Enter your prompt here..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition"
      >
        <SendHorizonal size={20} />
      </button>
    </form>
  );
};

export default ChatBox;
