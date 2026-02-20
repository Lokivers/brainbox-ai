import React from "react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  role,
  content,
  timestamp,
}) => {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div
        className={`glass-light rounded-2xl px-4 py-3 max-w-xs md:max-w-md lg:max-w-lg transition-smooth ${
          isUser
            ? "bg-blue-500/20 border-blue-400/30"
            : "bg-slate-700/20 border-slate-400/30"
        }`}
      >
        <p className="text-sm md:text-base leading-relaxed text-slate-100">
          {content}
        </p>
        {timestamp && (
          <span className="text-xs text-slate-400 mt-1 block">
            {timestamp}
          </span>
        )}
      </div>
    </div>
  );
};
