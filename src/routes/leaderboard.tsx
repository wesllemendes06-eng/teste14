import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Trophy,
  Skull,
  Flame,
  Package,
  Wheat,
  Rabbit,
  Users,
  Fish,
  Hammer,
  Dices,
  Home,
  Zap,
  Clock,
  Search,
  RefreshCw,
  Link2,
  ChevronLeft,
  ChevronRight,
  Crown,
  Radio,
} from "lucide-react";
import { getServers, loginWithSteam, type ServerSummary } from "@/lib/api";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard · MUNDO PERDIDO" },
      {
        name: "description",
        content:
          "Ranking do wipe atual em todos os servidores MUNDO PERDIDO. PvP, PvE, farm, raids e mais.",
      },
      { property: "og:title", content: "Leaderboard · MUNDO PERDIDO" },
      {
        property: "og:description",
        content:
          "Veja onde você está no ranking do wipe atual. PvP, PvE, raids, farm e mais.",
      },
    ],
  }),
  component: Leaderboard,
});

const categories = [
  { key: "general", label: "General", icon: Trophy },
  { key: "pvp", label: "PvP", icon: Skull },
  { key: "events", label: "Events", icon: Flame },
  { key: "resources", label: "Resources", icon: Package },
  { key: "farming", label: "Farming", icon: Wheat },
  { key: "fauna", label: "Fauna", icon: Rabbit },
  { key: "npcs", label: "NPCs", icon: Users },
  { key: "fishing", label: "Fishing", icon: Fish },
  { key: "raiding", label: "Raiding", icon: Hammer },
  { key: "casino", label: "Casino", icon: Dices },
  { key: "base", label: "Base", icon: Home },
  { key: "electricity", label: "Electricity", icon: Zap },
  { key: "time", label: "Time", icon: Clock },
];

const tiers = ["Bronze III", "Bronze II", "Bronze I", "Silver II", "Silver I", "Gold II", "Gold I"];

const seedNames = [
  "chori", "Snow.", "HiT", "CASTRØ", "rak", "CuetØ", "PAMPA", "matheus",
  "J4RD3L", "SlimeDeMaracuya", "HULK", "BELGA ONO", "breno0.5", "TETE",
  "T1T0x__", "El Gandul", "REDFALCON", "WakingSpore", "z1nho", "koala",
  "Duda", "kayn", "pixote", "vovô Aim", "shadow", "phantom",
];

type Row = {
  rank: number;
  name: string;
  tier: string;
  global: number;
  pvp: number;
  pve: number;
  resources: number;
  events: number;
  raiding: number;
  traps: number;
  playedH: number;
  playedM: number;
};

function makeRows(): Row[] {
  return seedNames.map((n, i) => {
    const global = 3400 - i * 85 - ((i * 13) % 40);
    return {
      rank: i + 1,
      name: n,
      tier: tiers[Math.max(0, tiers.length - 1 - Math.floor(i / 4))],
      global,
      pvp: 700 - i * 22 + ((i * 7) % 30),
      pve: 620 - i * 18 + ((i * 11) % 40),
      resources: 1600 - i * 45 + ((i * 5) % 90),
      events: 1100 - i * 30 + ((i * 3) % 60),
      raiding: 620 - i * 20 + ((i * 17) % 50),
      traps: (i * 9) % 60,
      playedH: 28 - Math.floor(i / 2),
      playedM: (i * 7) % 60,
    };
  });
}

const servers = [
  "Global — all servers",
  "10x [Max 2]",
  "10x [Max 5]",
  "5x [Max 2]",
  "5x [Max 3]",
  "5x [Max 5]",
  "Vanilla",
];

function Leaderboard() {
  const [wipe, setWipe] = useState<"current" | "lifetime">("current");
  const [scope, setScope] = useState(servers[0]);
  const [cat, setCat] = useState("general");
  const [query, setQuery] = useState("");
  const [backendServers, setBackendServers] = useState<ServerSummary[]>([]);
  const rows = useMemo(makeRows, []);
  const filtered = rows.filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    let isMounted = true;
    getServers()
      .then((data) => {
        if (isMounted) {
          setBackendServers(data);
        }
      })
      .catch(() => undefined);

    return () => {
      isMounted = false;
    };
  }, []);

  const serverOptions = useMemo(() => {
    const names = backendServers.length > 0 ? backendServers.map((server) => server.name) : servers;
    return [servers[0], ...names.filter((name) => name !== servers[0])];
  }, [backendServers]);

  return (
    <div className="min-h-screen bg-background pt-28 pb-24 text-foreground">
      <div className="mx-auto max-w-7xl px-4">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -right-16 top-10 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />

          {/* Header row */}
          <div className="relative flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest">
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-emerald-300">
                  <Radio className="h-3 w-3 animate-pulse-dot" /> LIVE
                </span>
                <span className="rounded-full bg-primary/15 px-2.5 py-1 text-primary">
                  BETA
                </span>
              </div>
              <h1 className="text-5xl font-bold uppercase leading-none tracking-tight sm:text-7xl">
                Leader<span className="text-gradient-ember">board</span>
              </h1>
              <p className="mt-3 max-w-lg text-sm text-muted-foreground">
                7 servidores · 10x [Max 2], 10x [Max 5], 5x [Max 2], 5x [Max 3] +3
              </p>
            </div>

            <div className="flex items-start gap-6">
              <div className="text-right">
                <div className="font-mono text-3xl font-bold">1.120</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Players
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-3xl font-bold">7</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Servers
                </div>
              </div>
            </div>
          </div>

          {/* Tabs (ranking / titles / tournaments) */}
          <div className="mt-6 flex flex-wrap gap-1 border-b border-border">
            {["Ranking", "Titles", "Tournaments"].map((t, i) => (
              <button
                key={t}
                className={`relative px-4 py-2 text-sm font-semibold transition-colors ${
                  i === 0
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
                {i === 0 && (
                  <span className="absolute inset-x-4 -bottom-px h-0.5 rounded-full bg-primary" />
                )}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="glass-panel flex rounded-full p-1">
              {(["current", "lifetime"] as const).map((w) => (
                <button
                  key={w}
                  onClick={() => setWipe(w)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    wipe === w
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {w === "current" ? "Current wipe" : "Lifetime"}
                </button>
              ))}
            </div>

            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="glass-panel rounded-full bg-transparent px-4 py-2 text-xs font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary"
            >
              {serverOptions.map((s) => (
                <option key={s} value={s} className="bg-background">
                  {s}
                </option>
              ))}
            </select>

            <div className="glass-panel flex flex-1 min-w-[220px] items-center gap-2 rounded-full px-4 py-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Player or Steam ID…"
                className="w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground"
              />
            </div>

            <button className="glass-panel rounded-full px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground">
              25 / page
            </button>
            <button className="glass-panel grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:text-foreground">
              <Link2 className="h-3.5 w-3.5" />
            </button>
            <button className="glass-panel grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:text-foreground">
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Categories */}
          <div className="mt-6 -mx-2 flex items-center gap-1 overflow-x-auto px-2 pb-2 scrollbar-hidden">
            {categories.map((c) => {
              const active = cat === c.key;
              return (
                <button
                  key={c.key}
                  onClick={() => setCat(c.key)}
                  className={`group relative flex shrink-0 flex-col items-center gap-1 rounded-xl px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <c.icon
                    className={`h-4 w-4 ${active ? "text-primary" : ""}`}
                  />
                  {c.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sign in CTA */}
        <div className="glass-panel mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
          <div>
            <div className="font-bold">See where you stand</div>
            <p className="text-sm text-muted-foreground">
              Sign in with Steam to pin your row and jump to your position on this board.
            </p>
          </div>
          <button
            onClick={() => loginWithSteam()}
            className="flex items-center gap-2 rounded-full bg-[#171a21] px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 0C5.6 0 .3 4.9 0 11.2l6.4 2.6a3.4 3.4 0 011.9-.6l.3.001 2.8-4.1v-.1a4.5 4.5 0 119 0 4.5 4.5 0 01-4.5 4.6h-.1L11.7 16v.2a3.4 3.4 0 01-6.6 1.1L0 15.2C1.4 20.3 6.3 24 12 24c6.6 0 12-5.4 12-12S18.6 0 12 0zm-4.5 18.2l-1.6-.7a2.6 2.6 0 004.8-1.4 2.6 2.6 0 00-3.9-2.2l1.6.7a1.9 1.9 0 11-.9 3.6zm12.5-6.7a3 3 0 11-6 0 3 3 0 016 0zm-5.2 0a2.3 2.3 0 104.5 0 2.3 2.3 0 00-4.5 0z" />
            </svg>
            Sign in with Steam
          </button>
        </div>

        {/* Table */}
        <div className="glass-panel mt-6 overflow-hidden rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div className="text-sm">
              <span className="font-bold">General</span>{" "}
              <span className="text-muted-foreground">· Global rating</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <button className="glass-panel grid h-7 w-7 place-items-center rounded-full hover:text-foreground">
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span>1–25 of 1.120</span>
              <button className="glass-panel grid h-7 w-7 place-items-center rounded-full hover:text-foreground">
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  <th className="px-4 py-3 text-left">#</th>
                  <th className="px-4 py-3 text-left">Player</th>
                  <th className="px-4 py-3 text-right text-primary">Global</th>
                  <th className="px-4 py-3 text-right">PvP</th>
                  <th className="px-4 py-3 text-right">PvE</th>
                  <th className="px-4 py-3 text-right">Resources</th>
                  <th className="px-4 py-3 text-right">Events</th>
                  <th className="px-4 py-3 text-right">Raiding</th>
                  <th className="px-4 py-3 text-right">Trampas</th>
                  <th className="px-4 py-3 text-right">Played</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr
                    key={r.rank}
                    className="border-t border-border/50 transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-4 py-3">
                      <RankBadge rank={r.rank} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold text-white"
                          style={{
                            background: `linear-gradient(135deg, hsl(${
                              (r.name.charCodeAt(0) * 13) % 360
                            } 60% 40%), hsl(${
                              (r.name.charCodeAt(0) * 13 + 60) % 360
                            } 60% 25%))`,
                          }}
                        >
                          {r.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate font-semibold">{r.name}</div>
                          <span className="mt-0.5 inline-block rounded bg-white/5 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                            {r.tier}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-primary">
                      {r.global}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-muted-foreground">{r.pvp}</td>
                    <td className="px-4 py-3 text-right font-mono text-muted-foreground">{r.pve}</td>
                    <td className="px-4 py-3 text-right font-mono text-muted-foreground">{r.resources}</td>
                    <td className="px-4 py-3 text-right font-mono text-muted-foreground">{r.events}</td>
                    <td className="px-4 py-3 text-right font-mono text-muted-foreground">{r.raiding}</td>
                    <td className="px-4 py-3 text-right font-mono text-muted-foreground">{r.traps || "—"}</td>
                    <td className="px-4 py-3 text-right font-mono text-muted-foreground">
                      {r.playedH}h {r.playedM}m
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1)
    return (
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-b from-yellow-400 to-yellow-600 font-bold text-yellow-950">
        <Crown className="h-4 w-4" />
      </div>
    );
  if (rank === 2)
    return (
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-b from-slate-300 to-slate-500 font-bold text-slate-900">
        2
      </div>
    );
  if (rank === 3)
    return (
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-b from-orange-400 to-orange-700 font-bold text-orange-950">
        3
      </div>
    );
  return (
    <span className="font-mono text-sm text-muted-foreground">{rank}</span>
  );
}
