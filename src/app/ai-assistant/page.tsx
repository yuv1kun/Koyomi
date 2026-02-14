"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bot,
  User,
  Send,
  Loader2,
  Sparkles,
  AlertCircle,
  RefreshCw,
  Trash2,
  Copy,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatStatus {
  status: string;
  ollama: boolean;
  llama3Available?: boolean;
  models?: string[];
  error?: string;
}

const EXAMPLE_PROMPTS = [
  {
    category: "Basics",
    prompts: [
      "What are the 27 Nakshatras?",
      "Explain the Tithi system in Hindu calendar",
      "What is the difference between Rashi and Nakshatra?",
    ],
  },
  {
    category: "Calculations",
    prompts: [
      "How did Aryabhata calculate planetary positions?",
      "Explain the Sthityardha formula for eclipse duration",
      "What is the Manda correction in planetary calculations?",
    ],
  },
  {
    category: "History",
    prompts: [
      "Who wrote the Surya Siddhanta?",
      "What were Bhaskara II's contributions to astronomy?",
      "How accurate were ancient Indian eclipse predictions?",
    ],
  },
  {
    category: "Concepts",
    prompts: [
      "What are Rahu and Ketu in Indian astronomy?",
      "Explain the concept of Ayanamsha",
      "What is the significance of Pushya nakshatra?",
    ],
  },
];

export default function AIAssistantPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<ChatStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    checkStatus();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const checkStatus = async () => {
    try {
      const response = await fetch("/api/chat");
      const data = await response.json();
      setStatus(data);
      setError(null);
    } catch {
      setStatus({ status: "error", ollama: false, error: "Failed to check status" });
    }
  };

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          stream: true,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to get response");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const assistantMessageId = (Date.now() + 1).toString();

      setMessages((prev) => [...prev, {
        id: assistantMessageId,
        role: "assistant",
        content: "",
        timestamp: new Date(),
      }]);

      const decoder = new TextDecoder();
      let buffer = "";
      let fullContent = ""; // Accumulate full content

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") continue;

            try {
              const json = JSON.parse(data);
              if (json.content) {
                fullContent += json.content;
                // Update with full accumulated content to avoid duplication
                setMessages((prev) => {
                  const updated = prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { ...msg, content: fullContent }
                      : msg
                  );
                  return updated;
                });
              }
            } catch {
              // Skip invalid JSON
            }
          }
        }
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An error occurred";
      setError(errorMessage);
      
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant" && !last.content) {
          return prev.slice(0, -1);
        }
        return prev;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const copyMessage = async (content: string, id: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <main className={`pt-16 transition-all duration-300 ${sidebarOpen ? "lg:ml-64" : "lg:ml-16"}`}>
        <div className="h-[calc(100vh-4rem)] flex">
          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cosmic-purple to-stellar-blue flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-serif font-bold text-ghost-white flex items-center gap-2">
                      Koyomi AI Assistant
                      <Sparkles className="w-5 h-5 text-supernova-gold" />
                    </h1>
                    <p className="text-sm text-ghost-white/50">
                      {status?.ollama ? (
                        <span className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                          Connected to Llama 3 via Ollama
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-red-400">
                          <span className="w-2 h-2 rounded-full bg-red-400" />
                          Ollama not connected
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                {messages.length > 0 && (
                  <Button variant="outline" size="sm" onClick={clearChat}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear Chat
                  </Button>
                )}
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6">
              {messages.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-3xl mx-auto"
                >
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cosmic-purple/20 to-stellar-blue/20 flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-10 h-10 text-cosmic-purple" />
                    </div>
                    <h2 className="text-2xl font-serif text-ghost-white mb-2">
                      Ask me about Ancient Indian Astronomy
                    </h2>
                    <p className="text-ghost-white/60">
                      I can help you understand nakshatras, planetary calculations, eclipse predictions, and the mathematical methods of ancient astronomers.
                    </p>
                  </div>

                  {/* Example Prompts */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {EXAMPLE_PROMPTS.map((category) => (
                      <Card key={category.category} className="bg-white/5">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm text-cosmic-purple">
                            {category.category}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          {category.prompts.map((prompt) => (
                            <button
                              key={prompt}
                              onClick={() => sendMessage(prompt)}
                              disabled={!status?.ollama}
                              className="w-full text-left p-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-ghost-white/70 hover:text-ghost-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              {prompt}
                            </button>
                          ))}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="max-w-3xl mx-auto space-y-6">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "flex gap-4",
                        message.role === "user" ? "flex-row-reverse" : ""
                      )}
                    >
                      <div
                        className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                          message.role === "user"
                            ? "bg-stellar-blue/20"
                            : "bg-cosmic-purple/20"
                        )}
                      >
                        {message.role === "user" ? (
                          <User className="w-5 h-5 text-stellar-blue" />
                        ) : (
                          <Bot className="w-5 h-5 text-cosmic-purple" />
                        )}
                      </div>
                      <div
                        className={cn(
                          "flex-1 rounded-2xl px-5 py-3 relative group",
                          message.role === "user"
                            ? "bg-stellar-blue/20"
                            : "bg-white/5"
                        )}
                      >
                        <p className="text-ghost-white whitespace-pre-wrap">
                          {message.content}
                        </p>
                        {message.role === "assistant" && !message.content && isLoading && (
                          <div className="flex items-center gap-2 text-ghost-white/50">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Thinking...</span>
                          </div>
                        )}
                        {message.content && (
                          <button
                            onClick={() => copyMessage(message.content, message.id)}
                            className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            {copiedId === message.id ? (
                              <Check className="w-4 h-4 text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4 text-ghost-white/50" />
                            )}
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {error && (
                    <div className="flex items-center gap-2 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <span>{error}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={checkStatus}
                        className="ml-auto"
                      >
                        <RefreshCw className="w-4 h-4 mr-1" />
                        Retry
                      </Button>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-white/5">
              {!status?.ollama && (
                <div className="max-w-3xl mx-auto mb-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm">
                  <p className="font-medium">Ollama is not running</p>
                  <p className="text-yellow-400/70">
                    Start Ollama by running <code className="bg-black/30 px-1.5 py-0.5 rounded">ollama serve</code> in your terminal, then refresh this page.
                  </p>
                </div>
              )}
              <form onSubmit={handleSubmit} className="max-w-3xl mx-auto flex gap-3">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about ancient Indian astronomy..."
                  rows={1}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-ghost-white placeholder:text-ghost-white/40 focus:outline-none focus:border-cosmic-purple/50 resize-none"
                  disabled={isLoading || !status?.ollama}
                />
                <Button
                  type="submit"
                  disabled={!input.trim() || isLoading || !status?.ollama}
                  className="h-auto px-6 bg-gradient-to-r from-cosmic-purple to-stellar-blue hover:opacity-90"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
