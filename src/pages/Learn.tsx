import { useState, useRef, useEffect } from "react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Sparkles, Plus, X, Paperclip } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface Attachment { name: string; url: string; type: string; }
interface Message { role: "user" | "assistant"; content: string; }

const Learn = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "👋 Hi! I'm your AI study assistant. Ask me anything — explain concepts, solve problems, generate summaries, or create flashcards. You can also attach docs, PDFs, or photos using the + button." },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const handleFiles = async (files: FileList | null) => {
    if (!files || !user) return;
    setUploading(true);
    try {
      const newAtts: Attachment[] = [];
      for (const f of Array.from(files)) {
        const path = `${user.id}/chat/${Date.now()}-${f.name}`;
        const { error } = await supabase.storage.from("user-files").upload(path, f);
        if (error) { toast({ title: "Upload failed", description: error.message, variant: "destructive" }); continue; }
        const { data } = supabase.storage.from("user-files").getPublicUrl(path);
        newAtts.push({ name: f.name, url: data.publicUrl, type: f.type });
      }
      setAttachments((a) => [...a, ...newAtts]);
      if (newAtts.length) toast({ title: `Attached ${newAtts.length} file(s)` });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const send = async () => {
    if ((!input.trim() && attachments.length === 0) || streaming) return;
    const attText = attachments.length
      ? "\n\n[Attachments]\n" + attachments.map((a) => `- ${a.name}: ${a.url}`).join("\n")
      : "";
    const userMsg: Message = { role: "user", content: (input.trim() || "(see attachments)") + attText };
    const next = [...messages, userMsg];
    setMessages(next); setInput(""); setAttachments([]); setStreaming(true);
    setMessages((m) => [...m, { role: "assistant", content: "" }]);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://cktojjmavunpqcfziotm.supabase.co/functions/v1/ai-chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}) },
        body: JSON.stringify({ messages: next.map((m) => ({ role: m.role, content: m.content })) }),
      });
      if (!res.ok || !res.body) throw new Error(`AI error ${res.status}`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") continue;
          try {
            const json = JSON.parse(data);
            const delta = json.choices?.[0]?.delta?.content || "";
            if (delta) setMessages((m) => {
              const copy = [...m];
              copy[copy.length - 1] = { ...copy[copy.length - 1], content: copy[copy.length - 1].content + delta };
              return copy;
            });
          } catch {}
        }
      }
    } catch (e: any) {
      toast({ title: "AI error", description: e.message, variant: "destructive" });
    } finally { setStreaming(false); }
  };

  return (
    <AppLayout>
      <div className="h-[calc(100vh-3.5rem)] flex flex-col">
        <div className="border-b border-border px-6 py-3 flex items-center justify-between glass">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            <div>
              <h1 className="font-heading font-semibold text-foreground text-sm">AI Study Assistant</h1>
              <p className="text-xs text-muted-foreground">Powered by UNI-NOTE-AI</p>
            </div>
          </div>
          <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-primary" /><span className="text-xs text-muted-foreground">NotebookLM Mode</span></div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 max-w-3xl mx-auto w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "assistant" && <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1"><Bot className="w-4 h-4 text-primary" /></div>}
              <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-card border border-border text-foreground rounded-bl-sm"
              }`}>{msg.content || (streaming && i === messages.length - 1 ? "..." : "")}</div>
              {msg.role === "user" && <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1"><User className="w-4 h-4 text-accent" /></div>}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="border-t border-border px-4 py-4 glass">
          <div className="max-w-3xl mx-auto space-y-2">
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {attachments.map((a, i) => (
                  <div key={i} className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-2 py-1 text-xs">
                    <Paperclip className="w-3 h-3 text-primary" />
                    <span className="max-w-[160px] truncate">{a.name}</span>
                    <button onClick={() => setAttachments((arr) => arr.filter((_, idx) => idx !== i))}
                      className="text-muted-foreground hover:text-destructive">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <input ref={fileInputRef} type="file" multiple className="hidden"
                accept="image/*,application/pdf,.doc,.docx,.txt,.md,.ppt,.pptx,.xls,.xlsx"
                onChange={(e) => handleFiles(e.target.files)} />
              <Button variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()}
                disabled={uploading || streaming} title="Attach files or photos">
                <Plus className="w-5 h-5" />
              </Button>
              <Input placeholder={uploading ? "Uploading..." : "Ask anything..."} value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                className="bg-secondary border-border flex-1" disabled={streaming} />
              <Button variant="hero" size="icon" onClick={send}
                disabled={(!input.trim() && attachments.length === 0) || streaming}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Learn;
