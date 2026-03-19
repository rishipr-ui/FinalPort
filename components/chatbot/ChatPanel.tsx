"use client";
import { useChat } from "@ai-sdk/react";
import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChatMessage } from "./ChatMessage";

export function ChatPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat(({
    api: "/api/chat",
    initialMessages: [
      {
        id: "intro",
        role: "assistant",
        content: "Hi! I'm an AI assistant trained on Rishi's portfolio. Ask me about his projects, skills, or experience.",
      },
    ],
  }) as any) as any;
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 p-4 rounded-full bg-accent text-primary shadow-soft hover:shadow-lg transition-transform hover:scale-105 active:scale-95 z-40",
          isOpen ? "hidden" : "flex"
        )}
        aria-label="Open AI Assistant"
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[550px] max-h-[80vh] flex flex-col bg-primary shadow-soft border border-secondary rounded-2xl z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-secondary bg-secondary/30">
              <div>
                <h3 className="font-semibold text-textMain flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  AI Assistant
                </h3>
                <p className="text-xs text-subtle">Powered by Groq</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-secondary/50 transition-colors text-subtle hover:text-textMain"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message: any) => (
                <ChatMessage key={message.id} message={message as any} />
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-subtle" />
                    <span className="text-sm text-subtle">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-4 border-t border-secondary bg-primary"
            >
              <div className="relative">
                <input
                  type="text"
                  value={input || ""}
                  onChange={handleInputChange}
                  placeholder="Ask about my experience..."
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-secondary bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all text-sm placeholder:text-subtle"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !(input || "").trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg text-accent hover:bg-secondary disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
