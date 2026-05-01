import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { api, ApiError } from "@/lib/api";
import { User } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Trash2, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Admin() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const data = await api<{ items: User[] }>("/users");
      setUsers(data.items);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function changeRole(id: string, role: "user" | "admin") {
    try {
      const updated = await api<User>(`/users/${id}/role`, {
        method: "PUT", body: JSON.stringify({ role }),
      });
      setUsers((u) => u.map((x) => (x._id === id ? updated : x)));
      toast.success("Role updated");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Update failed");
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this user?")) return;
    try {
      await api(`/users/${id}`, { method: "DELETE" });
      setUsers((u) => u.filter((x) => x._id !== id));
      toast.success("User deleted");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Delete failed");
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-10">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight">Admin · Users</h1>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">Manage roles and accounts.</p>

        <Card className="mt-8 overflow-hidden bg-gradient-card">
          {loading ? (
            <div className="p-8 text-center text-sm text-muted-foreground">Loading…</div>
          ) : (
            <div className="divide-y divide-border">
              {users.map((u) => (
                <div key={u._id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{u.name}</p>
                      <Badge variant={u.role === "admin" ? "default" : "outline"}>{u.role}</Badge>
                      {me?._id === u._id && <Badge variant="secondary">you</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">{u.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select
                      value={u.role}
                      onValueChange={(v: "user" | "admin") => changeRole(u._id, v)}
                      disabled={me?._id === u._id}
                    >
                      <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="user">user</SelectItem>
                        <SelectItem value="admin">admin</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => remove(u._id)}
                      disabled={me?._id === u._id}
                      aria-label="Delete user"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
