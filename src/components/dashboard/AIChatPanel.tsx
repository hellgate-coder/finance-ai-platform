import { useState, useRef, useEffect } from "react";
import { Send, Bot, User } from "lucide-react";
import { ChatMessage } from "@/data/types";

const mockResponses: Record<string, string> = {
  default: "Based on your transaction history, I can see your spending patterns clearly. Your largest expense categories are Housing ($1,200) and Food & Dining ($580). Would you like specific advice on any category?",
  spending: "Your total spending this month is $1,940 across 7 categories. Housing takes up 38% of your expenses, followed by Food & Dining at 18%. Compared to last month, your overall spending decreased by 8%.",
  save: "Here are 3 ways to save more:\n\n1. **Meal prep** — Save ~$200/mo on dining out\n2. **Cancel unused subscriptions** — Save $35/mo\n3. **Use public transit** — Save ~$80/mo on rideshares\n\nTotal potential savings: **$315/month**",
  increase: "Your spending increased primarily in Food & Dining (+23%) and Entertainment (+17%). The Food increase is driven by more restaurant visits ($62 avg vs $45 last month). Consider setting a weekly dining-out budget of $50.",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("spend")) return mockResponses.spending;
  if (lower.includes("save") || lower.includes("cut") || lower.includes("reduce")) return mockResponses.save;
  if (lower.includes("increase") || lower.includes("why") || lower.includes("change")) return mockResponses.increase;
  return mockResponses.default;
}

const AIChatPanel = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi! I'm your AI financial advisor. Ask me anything about your spending, savings goals, or budget optimization. Try: \"Why did my spending increase?\"",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: "user", content: input.trim(), timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getResponse(userMsg.content),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, response]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="glass-card rounded-xl flex flex-col h-[420px] animate-fade-in">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="gradient-primary p-1.5 rounded-lg">
            <Bot className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-card-foreground">Ask AI</h3>
            <p className="text-[10px] text-muted-foreground">Retrieval-augmented financial advisor</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            {msg.role === "assistant" && (
              <div className="p-1 rounded-md bg-primary/10 h-fit mt-0.5">
                <Bot className="h-3 w-3 text-primary" />
              </div>
            )}
            <div className={`max-w-[80%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
              msg.role === "user"
                ? "gradient-primary text-primary-foreground"
                : "bg-muted/70 text-card-foreground"
            }`}>
              <p className="whitespace-pre-wrap">{msg.content}</p>
            </div>
            {msg.role === "user" && (
              <div className="p-1 rounded-md bg-secondary h-fit mt-0.5">
                <User className="h-3 w-3 text-muted-foreground" />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2">
            <div className="p-1 rounded-md bg-primary/10 h-fit mt-0.5">
              <Bot className="h-3 w-3 text-primary" />
            </div>
            <div className="bg-muted/70 px-3 py-2 rounded-xl">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="p-3 border-t border-border/50">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about your finances..."
            className="flex-1 bg-muted/50 border border-border/50 rounded-lg px-3 py-2 text-xs text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="gradient-primary p-2 rounded-lg disabled:opacity-40 transition-opacity"
          >
            <Send className="h-3.5 w-3.5 text-primary-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChatPanel;
