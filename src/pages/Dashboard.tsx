import { FormEvent, useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import { useAuth } from "@/context/AuthContext";
import { api, ApiError } from "@/lib/api";
import { Paginated, Task, TaskPriority, TaskStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Search, ListTodo, CheckCircle2, Clock } from "lucide-react";

const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
};
const PRIORITY_LABEL: Record<TaskPriority, string> = {
  low: "Low", medium: "Medium", high: "High",
};
const PRIORITY_VARIANT: Record<TaskPriority, "secondary" | "default" | "destructive"> = {
  low: "secondary", medium: "default", high: "destructive",
};

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | TaskStatus>("all");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);

  async function load() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (statusFilter !== "all") params.set("status", statusFilter);
      params.set("limit", "100");
      const data = await api<Paginated<Task>>(`/tasks?${params.toString()}`);
      setTasks(data.items);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [statusFilter]);
  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line
  }, [q]);

  const stats = useMemo(() => ({
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    inProgress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  }), [tasks]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this task?")) return;
    try {
      await api(`/tasks/${id}`, { method: "DELETE" });
      setTasks((t) => t.filter((x) => x._id !== id));
      toast.success("Task deleted");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Delete failed");
    }
  }

  function openCreate() { setEditing(null); setDialogOpen(true); }
  function openEdit(t: Task) { setEditing(t); setDialogOpen(true); }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, <span className="text-gradient">{user?.name}</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {user?.role === "admin"
                ? "Enterprise Overview: Monitoring all platform activities."
                : "Personal Workspace: Manage your assets and objectives."}
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="hero" onClick={openCreate} className="gap-2">
                <Plus className="h-4 w-4" /> New task
              </Button>
            </DialogTrigger>
            <TaskDialog
              key={editing?._id ?? "new"}
              editing={editing}
              onClose={() => setDialogOpen(false)}
              onSaved={(saved, isNew) => {
                setDialogOpen(false);
                if (isNew) setTasks((t) => [saved, ...t]);
                else setTasks((t) => t.map((x) => (x._id === saved._id ? saved : x)));
              }}
            />
          </Dialog>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={ListTodo} label="Total" value={stats.total} />
          <StatCard icon={Clock} label="To do" value={stats.todo} />
          <StatCard icon={Clock} label="In progress" value={stats.inProgress} />
          <StatCard icon={CheckCircle2} label="Done" value={stats.done} />
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title…" className="pl-9" />
          </div>
          <Select value={statusFilter} onValueChange={(v: "all" | TaskStatus) => setStatusFilter(v)}>
            <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="todo">To do</SelectItem>
              <SelectItem value="in_progress">In progress</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* List */}
        <div className="mt-6 grid gap-4">
          {loading ? (
            <Card className="p-8 text-center text-sm text-muted-foreground">Loading…</Card>
          ) : tasks.length === 0 ? (
            <Card className="p-16 text-center border-dashed bg-transparent">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <ListTodo className="h-6 w-6 text-muted-foreground/60" />
              </div>
              <h3 className="mt-4 text-lg font-medium">No records found</h3>
              <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto">
                Your workspace is currently empty. Get started by creating a new entry to track your progress.
              </p>
              <Button variant="outline" size="sm" onClick={openCreate} className="mt-6">
                <Plus className="mr-2 h-4 w-4" /> Create First Entry
              </Button>
            </Card>
          ) : (
            tasks.map((t) => (
              <Card key={t._id} className="bg-gradient-card p-5 transition-shadow hover:shadow-elegant">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold">{t.title}</h3>
                      <Badge variant="outline">{STATUS_LABEL[t.status]}</Badge>
                      <Badge variant={PRIORITY_VARIANT[t.priority]}>{PRIORITY_LABEL[t.priority]}</Badge>
                    </div>
                    {t.description && (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
                    )}
                    <p className="mt-3 text-xs text-muted-foreground">
                      Updated {new Date(t.updatedAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button size="icon" variant="ghost" onClick={() => openEdit(t)} aria-label="Edit">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => handleDelete(t._id)} aria-label="Delete">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: number }) {
  return (
    <Card className="bg-gradient-card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
    </Card>
  );
}

function TaskDialog({
  editing, onClose, onSaved,
}: {
  editing: Task | null;
  onClose: () => void;
  onSaved: (t: Task, isNew: boolean) => void;
}) {
  const [title, setTitle] = useState(editing?.title ?? "");
  const [description, setDescription] = useState(editing?.description ?? "");
  const [status, setStatus] = useState<TaskStatus>(editing?.status ?? "todo");
  const [priority, setPriority] = useState<TaskPriority>(editing?.priority ?? "medium");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = JSON.stringify({ title, description, status, priority });
      const saved = editing
        ? await api<Task>(`/tasks/${editing._id}`, { method: "PUT", body })
        : await api<Task>("/tasks", { method: "POST", body });
      toast.success(editing ? "Task updated" : "Task created");
      onSaved(saved, !editing);
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Save failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>{editing ? "Edit task" : "New task"}</DialogTitle>
      </DialogHeader>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="t-title">Title</Label>
          <Input id="t-title" required maxLength={140} value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="t-desc">Description</Label>
          <Textarea id="t-desc" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={(v: TaskStatus) => setStatus(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="todo">To do</SelectItem>
                <SelectItem value="in_progress">In progress</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Priority</Label>
            <Select value={priority} onValueChange={(v: TaskPriority) => setPriority(v)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="hero" disabled={submitting}>
            {submitting ? "Saving…" : editing ? "Save changes" : "Create task"}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
