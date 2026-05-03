import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2, ListTodo as ListIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

interface Todo { id: string; text: string; completed: boolean; due_date: string | null; }

export default function Todos() {
  const { user } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [due, setDue] = useState("");

  const load = async () => {
    const { data } = await supabase.from("todos").select("*").order("created_at", { ascending: false });
    if (data) setTodos(data as any);
  };
  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!text.trim() || !user) return;
    await supabase.from("todos").insert({ user_id: user.id, text: text.trim(), due_date: due || null });
    setText(""); setDue(""); load();
  };
  const toggle = async (t: Todo) => { await supabase.from("todos").update({ completed: !t.completed }).eq("id", t.id); load(); };
  const remove = async (id: string) => { await supabase.from("todos").delete().eq("id", id); load(); };

  return (
    <AppLayout>
      <div className="px-6 py-8 container mx-auto max-w-3xl">
        <h1 className="font-heading text-3xl font-bold flex items-center gap-2 mb-6"><ListIcon className="w-7 h-7 text-primary" /> To-Do List</h1>
        <div className="flex gap-2 mb-6">
          <Input placeholder="Add a task..." value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} />
          <Input type="date" value={due} onChange={(e) => setDue(e.target.value)} className="w-44" />
          <Button variant="hero" onClick={add}><Plus className="w-4 h-4" /></Button>
        </div>
        <div className="space-y-2">
          {todos.map((t) => (
            <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
              <Checkbox checked={t.completed} onCheckedChange={() => toggle(t)} />
              <div className="flex-1">
                <p className={t.completed ? "line-through text-muted-foreground" : "text-foreground"}>{t.text}</p>
                {t.due_date && <p className="text-xs text-muted-foreground">Due {t.due_date}</p>}
              </div>
              <button onClick={() => remove(t.id)}><Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" /></button>
            </div>
          ))}
          {todos.length === 0 && <p className="text-center text-muted-foreground py-12">All clear! Add your first task above.</p>}
        </div>
      </div>
    </AppLayout>
  );
}
