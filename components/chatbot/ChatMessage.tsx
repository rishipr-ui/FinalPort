import { cn } from "@/lib/utils";

export interface MessageData {
  id: string;
  role: string;
  content: string;
}

interface ChatMessageProps {
  message: MessageData;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "bg-accent text-primary rounded-tr-sm"
            : "bg-secondary text-textMain rounded-tl-sm"
        )}
      >
        {message.content}
      </div>
    </div>
  );
}
