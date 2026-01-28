type MessageBubbleProps = {
  sender: "user" | "bot";
  text: string;
};

export default function MessageBubble({
  sender,
  text,
}: MessageBubbleProps) {
  const isUser = sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`px-4 py-2 rounded-2xl max-w-[75%] text-sm shadow
        ${
          isUser
            ? "bg-indigo-600 text-white rounded-br-none"
            : "bg-gray-200 text-gray-800 rounded-bl-none"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
