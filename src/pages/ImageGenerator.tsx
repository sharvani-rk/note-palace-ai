import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageIcon, Sparkles, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export default function ImageGenerator() {
  const { toast } = useToast();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true); setImageUrl(null);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch(`https://cktojjmavunpqcfziotm.supabase.co/functions/v1/ai-chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}) },
        body: JSON.stringify({ mode: "image", prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setImageUrl(data.imageUrl);
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setLoading(false); }
  };

  return (
    <AppLayout>
      <div className="px-6 py-8 container mx-auto max-w-3xl">
        <h1 className="font-heading text-3xl font-bold flex items-center gap-2 mb-2"><ImageIcon className="w-7 h-7 text-primary" /> AI Image Generator</h1>
        <p className="text-muted-foreground mb-6">Describe an image and let AI create it.</p>
        <div className="flex gap-2 mb-6">
          <Input placeholder="A futuristic study desk with neon lights..." value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => e.key === "Enter" && generate()} />
          <Button variant="hero" onClick={generate} disabled={loading || !prompt.trim()}>
            <Sparkles className="w-4 h-4 mr-1" /> {loading ? "Generating..." : "Generate"}
          </Button>
        </div>
        {loading && <div className="aspect-square rounded-2xl bg-muted animate-pulse" />}
        {imageUrl && (
          <div className="space-y-3">
            <img src={imageUrl} alt={prompt} className="rounded-2xl w-full shadow-card" />
            <a href={imageUrl} download="generated.png">
              <Button variant="outline"><Download className="w-4 h-4 mr-1" /> Download</Button>
            </a>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
