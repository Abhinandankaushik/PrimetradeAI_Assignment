import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { LogOut, ShieldCheck, User as UserIcon, Sparkles } from "lucide-react";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    (localStorage.getItem("theme") as "light" | "dark") || "light"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-elegant">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg tracking-tight">Primetrade<span className="text-gradient">AI</span></span>
        </Link>

        <nav className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀︎" : "☾"}
          </button>
          {user ? (
            <>
              <Link to="/dashboard">
                <Button variant="ghost" size="sm">Dashboard</Button>
              </Link>
              {user.role === "admin" && (
                <Link to="/admin">
                  <Button variant="ghost" size="sm" className="gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" /> Admin
                  </Button>
                </Link>
              )}
              <div className="hidden sm:flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm">
                <UserIcon className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-medium">{user.name}</span>
                <span className="text-xs text-muted-foreground">· {user.role}</span>
              </div>
              <Button variant="outline" size="sm" onClick={() => { logout(); navigate("/login"); }}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
              <Link to="/register"><Button variant="hero" size="sm">Get started</Button></Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
