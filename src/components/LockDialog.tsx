import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Lock, Unlock } from "lucide-react";
import { hashPassword, verifyPassword } from "@/lib/lock";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  mode: "set" | "unlock";
  projectId: string;
  passwordHash?: string | null;
  onSuccess: () => void;
}

export function LockDialog({ open, onOpenChange, mode, projectId, passwordHash, onSuccess }: Props) {
  const [pwd, setPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handle = async () => {
    if (!pwd) return;
    setLoading(true);
    try {
      if (mode === "set") {
        if (pwd !== confirmPwd) { toast({ title: "Passwords don't match", variant: "destructive" }); return; }
        const hash = await hashPassword(pwd);
        const { error } = await supabase.from("projects").update({ is_locked: true, password_hash: hash }).eq("id", projectId);
        if (error) throw error;
        toast({ title: "Folder locked 🔒" });
        onSuccess(); onOpenChange(false);
      } else {
        if (!passwordHash) return;
        const ok = await verifyPassword(pwd, passwordHash);
        if (!ok) { toast({ title: "Wrong password", variant: "destructive" }); return; }
        toast({ title: "Unlocked 🔓" });
        onSuccess(); onOpenChange(false);
      }
      setPwd(""); setConfirmPwd("");
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setLoading(false); }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {mode === "set" ? <Lock className="w-5 h-5" /> : <Unlock className="w-5 h-5" />}
            {mode === "set" ? "Lock this folder" : "Enter password"}
          </DialogTitle>
          <DialogDescription>
            {mode === "set" ? "Set a password. You'll need it to open this folder." : "This folder is locked. Enter password to open."}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1">
            <Label>Password</Label>
            <Input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} autoFocus
              onKeyDown={(e) => e.key === "Enter" && mode === "unlock" && handle()} />
          </div>
          {mode === "set" && (
            <div className="space-y-1">
              <Label>Confirm password</Label>
              <Input type="password" value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handle()} />
            </div>
          )}
          <Button onClick={handle} disabled={loading || !pwd} className="w-full" variant="hero">
            {mode === "set" ? "Lock folder" : "Unlock"}
          </Button>
          {mode === "unlock" && (
            <p className="text-xs text-muted-foreground text-center">
              Forgot the folder password? Use the "Reset folder password" link in the menu (we'll email a reset link).
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
