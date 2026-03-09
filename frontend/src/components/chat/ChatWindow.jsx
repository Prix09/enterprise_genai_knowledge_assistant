import { useState } from "react";
import ChatHistory from "./ChatHistory";
import ChatInput from "./ChatInput";
import { askQuestionStream } from "../../api/chat.api";

export default function ChatWindow() {

  const [messages, setMessages] = useState([]);

  const handleSend = async (question) => {

    const userMessage = { role: "user", text: question };
    setMessages(prev => [...prev, userMessage, { role: "assistant", text: "" }]);

    try {
      const stream = await askQuestionStream(question);
      
      for await (const chunk of stream) {
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          lastMessage.text += chunk;
          return newMessages;
        });
      }

    } catch {
      setMessages(prev => {
        const newMessages = [...prev];
        const lastMessage = newMessages[newMessages.length - 1];
        lastMessage.text += "\n[Server connection error.]";
        return newMessages;
      });
    }
  };

  return (
    <div className="flex flex-col h-full">

      <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
        <ChatHistory messages={messages} />
      </div>

      <div className="border-t bg-white p-4">
        <ChatInput onSend={handleSend} />
      </div>

    </div>
  );
}