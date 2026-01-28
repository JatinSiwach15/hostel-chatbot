"use client";

import { useState } from "react";
import MessageBubble from "@/components/MessageBubble";
import ComplaintModal from "@/components/ComplaintModal";

type Message = {
  sender: "user" | "bot";
  text: string;
};

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hi 👋 I’m your Hostel Assistant." },
  ]);
  const [input, setInput] = useState("");
  const [openComplaint, setOpenComplaint] = useState(false);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    const userInput = input.toLowerCase();
    setInput("");

    if (userInput.includes("complaint")) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Opening complaint window…" },
      ]);
      setOpenComplaint(true);
      return;
    }

    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: data.reply },
    ]);

    setLoading(false);
  };

  return (
    <>
      <div className="w-[380px] h-[520px] bg-white rounded-xl shadow-xl flex flex-col">
        <div className="bg-indigo-600 text-white p-3 rounded-t-xl">
          Hostel AI Assistant
        </div>

        <div className="flex-1 p-3 overflow-y-auto space-y-3">
          {messages.map((msg, i) => (
            <MessageBubble key={i} sender={msg.sender} text={msg.text} />
          ))}
          {loading && <MessageBubble sender="bot" text="Typing..." />}
        </div>

        <div className="p-3 flex gap-2 border-t">
          <input
            className="border rounded-lg p-2 flex- text-black"
            placeholder="Ask about rules, mess, complaints..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="bg-indigo-600 text-white px-4 rounded-lg"
          >
            Send
          </button>
        </div>
      </div>

      {openComplaint && (
        <ComplaintModal onClose={() => setOpenComplaint(false)} />
      )}
    </>
  );
}
