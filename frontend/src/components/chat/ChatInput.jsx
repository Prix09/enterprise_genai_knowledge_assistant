import { useState } from "react";

export default function ChatInput({ onSend }) {

  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;

    onSend(text);
    setText("");
  };

  return (
    <div className="flex gap-2">

      <input
        type="text"
        placeholder="Ask something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring"
      />

      <button
        onClick={handleSend}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Send
      </button>

    </div>
  );
}