import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, StickyNote as StickyIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

const COLORS = ["yellow", "pink", "blue", "green", "purple"] as const;
const colorClass: Record<string, string> = {
  yellow: "bg-yellow-100 border-yellow-300",
  pink: "bg-pink-100 border-pink-300",
  blue: "bg-blue-100 border-blue-300",
  green: "bg-green-100 border-green-300",
  purple: "bg-purple-100 border-purple-300",
};

interface Note { id: string; title: string | null; content: string | null; color: string; }

export default function StickyNotes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);

  const load = async () => {
    const { data } = await supabase.from("sticky_notes").select("*").order("created_at", { ascending: false });
    if (data) setNotes(data as any);
  };
  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!user) return;
    await supabase.from("sticky_notes").insert({ user_id: user.id, title: "New note", content: "", color: COLORS[Math.floor(Math.random() * COLORS.length)] });
    load();
  };
  const update = async (id: string, patch: Partial<Note>) => {
    await supabase.from("sticky_notes").update(patch).eq("id", id);
  };
  const remove = async (id: string) => {
    await supabase.from("sticky_notes").delete().eq("id", id);
    load();
  };

  return (
    <AppLayout>
      <div className="px-6 py-8 container mx-auto max-w-6xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-heading text-3xl font-bold flex items-center gap-2"><StickyIcon className="w-7 h-7 text-primary" /> Sticky Notes</h1>
            <p className="text-muted-foreground mt-1">{notes.length} note{notes.length !== 1 ? "s" : ""}</p>
          </div>
          <Button variant="hero" onClick={add}><Plus className="w-4 h-4 mr-1" /> New note</Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((n) => (
            <div key={n.id} className={`p-4 rounded-xl border-2 ${colorClass[n.color] || colorClass.yellow} text-slate-800 shadow-card`}>
              <div className="flex items-center justify-between mb-2">
                <Input defaultValue={n.title || ""} onBlur={(e) => update(n.id, { title: e.target.value })}
                  className="bg-transparent border-0 font-semibold text-slate-800 px-0 focus-visible:ring-0" />
                <button onClick={() => remove(n.id)}><Trash2 className="w-4 h-4 text-slate-600 hover:text-red-600" /></button>
              </div>
              <Textarea defaultValue={n.content || ""} onBlur={(e) => update(n.id, { content: e.target.value })}
                className="bg-transparent border-0 min-h-[120px] resize-none focus-visible:ring-0 text-slate-700 px-0" placeholder="Write..." />
              <div className="flex gap-1 mt-2">
                {COLORS.map((c) => (
                  <button key={c} onClick={() => { update(n.id, { color: c }); load(); }}
                    className={`w-5 h-5 rounded-full border ${colorClass[c]}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
        {notes.length === 0 && <p className="text-center text-muted-foreground py-12">No notes yet. Click "New note" to start.</p>}
      </div>
    </AppLayout>
  );
}
