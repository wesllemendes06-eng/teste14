import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Home,
  ShoppingBag,
  Users,
  Trophy,
  MessageCircle,
  LogIn,
  Skull,
  Workflow,
  Menu,
  X,
} from "lucide-react";
import { clearStoredAuth, getProfile, getStoredAuth, hydrateAuthFromQuery, loginWithSteam, logout, type AuthUser } from "@/lib/api";

const navItems = [
  { icon: Home, label: "Início", to: "/" },
  { icon: ShoppingBag, label: "Loja", to: "/loja", badge: "Oferta" },
  { icon: Users, label: "Usuários", to: "/", hash: "stats" },
  { icon: Workflow, label: "Arquitetura", to: "/arquitetura" },
  { icon: Trophy, label: "Leaderboard", to: "/leaderboard", badge: "NEW" },
  { icon: MessageCircle, label: "Discord", to: "/", hash: "contact" },
];

export function Header() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const syncAuth = async () => {
      const hasToken = hydrateAuthFromQuery(window.location.search);
      const auth = getStoredAuth();
      if (auth.token) {
        try {
          const profile = await getProfile();
          setUser(profile.user);
        } catch {
          clearStoredAuth();
          setUser(null);
        }
      } else if (hasToken) {
        const refreshed = getStoredAuth();
        if (refreshed.token) {
          try {
            const profile = await getProfile();
            setUser(profile.user);
          } catch {
            clearStoredAuth();
            setUser(null);
          }
        }
      } else {
        setUser(null);
      }
    };

    void syncAuth();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (menuRef.current && !menuRef.current.contains(target) && !buttonRef.current?.contains(target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const handleAuthClick = async () => {
    if (user) {
      await logout();
      setUser(null);
      return;
    }

    loginWithSteam();
  };

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="glass-panel relative mx-auto mt-3 flex max-w-6xl flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-wide">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <Skull className="h-4 w-4" />
          </span>
          <span className="hidden sm:inline">MUNDO PERDIDO</span>
        </Link>

        <nav className="hidden flex-1 items-center justify-end md:flex">
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                hash={item.hash}
                className="group relative flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground sm:px-3 sm:text-sm"
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap">{item.label}</span>
                {item.badge && (
                  <span className="rounded-full bg-primary/90 px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/5 text-foreground transition-all duration-200 hover:bg-white/10 md:hidden"
            aria-label="Abrir menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <button
            onClick={handleAuthClick}
            className="glass-panel flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground sm:px-4"
          >
            <LogIn className="h-4 w-4 shrink-0" /> <span className="whitespace-nowrap">{user ? user.username : "Entrar"}</span>
          </button>
        </div>

        <div
          ref={menuRef}
          className={`absolute left-0 right-0 top-full mt-2 transition-all duration-300 ease-out md:hidden ${isMenuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
        >
          <div className="glass-panel rounded-lg border border-white/10 p-2">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  hash={item.hash}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto rounded-full bg-primary/90 px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
