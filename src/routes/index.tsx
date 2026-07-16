import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ShoppingBag,
  Users,
  Trophy,
  MessageCircle,
  LogIn,
  MapPin,
  Timer,
  Zap,
  Target,
  Shield,
  Skull,
  ChevronRight,
  Radio,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import mapImg from "@/assets/map1.jpg";
import serverImg from "@/assets/server1.jpg";
import { ArchitectureShowcase } from "@/components/ArchitectureShowcase";
import { connectLiveUpdates, getServerInfo, getServers, type ServerInfo, type ServerSummary } from "@/lib/api";

export const Route = createFileRoute("/")({
  component: Index,
});

const servers = [
  {
    tag: "5X [MAX 4]",
    mode: "PVP",
    wipedAgo: "3h ago",
    days: 3,
    hours: 19,
    minutes: 14,
    when: "Sat, Jul 18 · 15:00",
    playing: 5,
    slots: 200,
    voting: false,
  },
  {
    tag: "5X [Solo/Duo]",
    mode: "PVP",
    wipedAgo: "yesterday",
    days: 1,
    hours: 16,
    minutes: 44,
    when: "Thu, Jul 16 · 12:30",
    playing: 50,
    slots: 200,
    voting: true,
  },
  {
    tag: "10X [Max 5]",
    mode: "PVP",
    wipedAgo: "5h ago",
    days: 3,
    hours: 17,
    minutes: 44,
    when: "Sat, Jul 18 · 13:30",
    playing: 13,
    slots: 200,
    voting: false,
  },
];

const kills = [
  { killer: "matheus", victim: "J4RD3L", server: "10X [SOLO/DUO]", part: "Left hand", dist: "3.7m", time: "19:45" },
  { killer: "SlimeDeMaracuya", victim: "HULK", server: "VANILLA [MAX 5]", part: "Pelvis", dist: "51.5m", time: "19:45" },
  { killer: "BELGA ONO", victim: "breno0.5", server: "10X [SOLO/DUO]", part: "Left hand", dist: "5.2m", time: "19:45" },
  { killer: "TETE", victim: "T1T0x__", server: "10X [SOLO/DUO]", part: "Arm", dist: "17.5m", time: "19:45" },
  { killer: "HULK", victim: "El Gandul", server: "VANILLA [MAX 5]", part: "Chest", dist: "19.4m", time: "19:44" },
  { killer: "REDFALCON", victim: "WakingSpore", server: "VANILLA [MAX 5]", part: "Pelvis", dist: "3.2m", time: "19:44" },
];

const features = [
  { icon: Shield, title: "Zero Tolerance for Cheaters", text: "Active admin team and anti-cheat monitoring 24/7 to keep the wipe fair." },
  { icon: Zap, title: "High-Tick, Low-Latency", text: "Bare-metal servers optimized for Rust — smooth combat even on raid nights." },
  { icon: Target, title: "Balanced Loot & Rates", text: "Curated 5X and 10X gather rates that reward skill without breaking progression." },
  { icon: Radio, title: "Weekly Wipes", text: "Fresh map every Thursday and Saturday. Vote the map before it drops." },
];

const faq = [
  { q: "How often do the servers wipe?", a: "Full wipes happen every Thursday and Saturday. BP wipes are monthly on the first forced wipe." },
  { q: "Is there a group limit?", a: "Yes — each server has a clear cap (Solo/Duo, Max 4, Max 5). Overgrouping is bannable, no exceptions." },
  { q: "Which regions are the servers hosted in?", a: "Primary region is São Paulo, Brazil. We also run a EU-Frankfurt edge for our vanilla wipe." },
  { q: "How do I report a cheater?", a: "Open a ticket on our Discord with the player's Steam ID and a clip. Most reports are actioned within 30 minutes." },
];

function Index() {
  const [serversState, setServersState] = useState<ServerSummary[]>([]);
  const [serverInfo, setServerInfo] = useState<Record<string, ServerInfo>>({});
  const [liveMessage, setLiveMessage] = useState<string>("No live updates yet");

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const data = await getServers();
        if (isMounted) {
          setServersState(data);
        }

        for (const server of data) {
          try {
            const info = await getServerInfo(server.id);
            if (isMounted) {
              setServerInfo((current) => ({ ...current, [server.id]: info }));
            }
          } catch {
            // Keep the fallback values if the backend is still offline.
          }
        }
      } catch {
        setServersState([]);
      }
    };

    load();

    const socket = connectLiveUpdates((message) => {
      const payload = message.payload as { message?: string; serverId?: string; status?: string } | undefined;
      if (payload?.message) {
        setLiveMessage(payload.message);
      }
    });

    return () => {
      isMounted = false;
      socket.close();
    };
  }, []);

  const resolvedServers = useMemo(() => {
    if (serversState.length > 0) {
      return serversState.map((server, index) => ({
        tag: server.name,
        mode: server.status,
        wipedAgo: server.lastSeenAt ? `last seen ${new Date(server.lastSeenAt).toLocaleString()}` : "waiting for status",
        days: 0,
        hours: 0,
        minutes: 0,
        when: server.updatedAt,
        playing: serverInfo[server.id]?.players ?? 0,
        slots: serverInfo[server.id]?.maxPlayers ?? 100,
        voting: false,
      }));
    }

    return servers;
  }, [serverInfo, serversState]);

  const onlinePlayers = useMemo(() => resolvedServers.reduce((sum, server) => sum + server.playing, 0), [resolvedServers]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section id="top" className="relative isolate overflow-hidden pt-40 pb-20">
        <div className="absolute inset-0 -z-10">
          <img src={heroBg} alt="" width={1920} height={1080} className="h-full w-full object-cover object-center opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
          <div className="absolute left-1/2 top-40 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/25 blur-[140px]" />
        </div>

        <div className="mx-auto flex max-w-5xl flex-col items-center px-4 text-center animate-float-in">
          <span className="glass-panel mb-6 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse-dot rounded-full bg-primary align-middle" />
            {onlinePlayers} players online right now
          </span>
          <h1 className="text-5xl font-bold uppercase leading-none tracking-tight sm:text-7xl md:text-8xl">
            MUNDO <span className="text-gradient-ember">PERDIDO</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            Your Rust home since <span className="font-semibold text-primary">2017</span>
          </p>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground/80 sm:text-base">
            Competitive servers for players who take it seriously.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#servers"
              className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--glow-orange)] transition-transform hover:scale-105"
            >
              <Trophy className="h-4 w-4" /> View Leaderboard
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#servers" className="glass-panel rounded-full px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
              Join a server
            </a>
          </div>
        </div>
      </section>

      {/* Servers + kills */}
      <section id="servers" className="mx-auto max-w-7xl px-4 pb-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Server list */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">Nuestros servidores</h2>
                <p className="text-sm text-muted-foreground">Pick a server, vote the map, and join.</p>
              </div>
              <div id="stats" className="flex flex-wrap gap-3 text-xs">
                {[
                  { label: "Monthly players", value: "3,872", color: "bg-primary/15 text-primary" },
                  { label: "Total players", value: "211,277", color: "bg-blue-500/15 text-blue-300" },
                  { label: "Registered", value: "7,239", color: "bg-emerald-500/15 text-emerald-300" },
                ].map((s) => (
                  <div key={s.label} className={`flex items-center gap-2 rounded-xl px-3 py-2 ${s.color}`}>
                    <Users className="h-4 w-4" />
                    <div className="text-left">
                      <div className="text-sm font-bold leading-tight">{s.value}</div>
                      <div className="text-[10px] uppercase tracking-wider opacity-80">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {resolvedServers.map((s, i) => (
                <article
                  key={s.tag}
                  className="group overflow-hidden rounded-2xl border border-border bg-card/60 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--glow-orange)]"
                  style={{ animation: `float-in 0.6s ease-out ${i * 0.08}s both` }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={serverImg}
                      alt={s.tag}
                      loading="lazy"
                      width={1200}
                      height={700}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    {s.voting && (
                      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[10px] font-bold uppercase text-emerald-950">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-950" /> Voting open
                      </div>
                    )}
                    <div className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium backdrop-blur">
                      {s.mode}
                    </div>
                  </div>
                  <div className="space-y-4 p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold">
                        🇧🇷 {s.tag}
                      </h3>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                        ● {s.mode}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-black/30 p-3">
                      <img src={mapImg} width={64} height={64} alt="" loading="lazy" className="h-12 w-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Live status</div>
                        <div className="truncate text-sm font-semibold">{liveMessage}</div>
                      </div>
                      <MapPin className="h-4 w-4 shrink-0 text-primary" />
                    </div>
                    <div className="rounded-xl bg-black/30 p-3">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
                        <span className="flex items-center gap-1"><Timer className="h-3 w-3" /> Next wipe</span>
                        <span>{s.when}</span>
                      </div>
                      <div className="mt-2 flex items-baseline gap-1 font-mono text-2xl font-bold">
                        <span>{s.playing}</span><span className="text-xs text-muted-foreground">/ {s.slots}</span>
                      </div>
                    </div>
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Playing</span>
                        <span className="font-mono font-bold">{s.playing} <span className="text-muted-foreground">/ {s.slots}</span></span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                        <div className="h-full rounded-full bg-gradient-to-r from-primary to-orange-400" style={{ width: `${(s.playing / s.slots) * 100}%` }} />
                      </div>
                    </div>
                    <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-primary to-orange-600 py-3 text-sm font-bold text-primary-foreground shadow-lg transition-transform hover:scale-[1.02]">
                      <LogIn className="h-4 w-4" /> Entrar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Latest kills */}
          <aside className="glass-panel rounded-3xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold">Latest kills</h3>
                  <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-400" /> LIVE
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground">All servers · live · 12 kills · 18:45</p>
              </div>
              <button className="rounded-full bg-primary/90 px-2.5 py-1.5 text-[10px] font-bold text-primary-foreground">
                <Trophy className="h-3.5 w-3.5" />
              </button>
            </div>
            <ul className="space-y-2">
              {kills.map((k, i) => (
                <li
                  key={i}
                  className="group rounded-xl border border-transparent bg-black/20 p-3 text-xs transition-colors hover:border-primary/30 hover:bg-black/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Skull className="h-3.5 w-3.5 text-primary" />
                      <span className="font-semibold">{k.killer}</span>
                      <span className="text-muted-foreground">→</span>
                      <span className="text-muted-foreground">{k.victim}</span>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">{k.time}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span className="rounded bg-primary/10 px-1.5 py-0.5 font-bold text-primary">{k.server}</span>
                    <span>● {k.part}</span>
                    <span>■ {k.dist}</span>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Features */}
      <section id="about" className="relative border-t border-border py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Why MUNDO PERDIDO</span>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Built for the wipe, day one to day seven</h2>
            <p className="mt-4 text-muted-foreground">
              Nine years of running the most competitive Rust community in Brazil — so every raid feels fair, fast, and worth grinding for.
            </p>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 transition-all hover:-translate-y-1 hover:border-primary/50"
                style={{ animation: `float-in 0.6s ease-out ${i * 0.08}s both` }}
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
                <f.icon className="h-8 w-8 text-primary" />
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture overview */}
      <section id="architecture" className="border-t border-border py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Arquitetura</span>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Backend, worker e frontend em uma mesma visão</h2>
            <p className="mt-4 text-muted-foreground">
              A experiência do servidor Rust é alimentada por uma camada de API, um worker persistente e integrações externas que mantêm leaderboard, loja e live feed atualizados.
            </p>
          </div>
          <ArchitectureShowcase compact />
          <div className="mt-8 flex justify-center">
            <Link to="/arquitetura" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--glow-orange)] transition-transform hover:scale-105">
              Ver visão completa <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Shop CTA */}
      <section id="plans" className="border-t border-border py-24">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Support the servers</span>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Get VIP perks</h2>
          <p className="mt-4 text-muted-foreground">
            Queue skip, chat colors, skins and more. All quality-of-life, no pay-to-win.
          </p>
          <Link
            to="/loja"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--glow-orange)] transition-transform hover:scale-105"
          >
            <ShoppingBag className="h-4 w-4" /> Ver pacotes VIP
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border py-24">
        <div className="mx-auto max-w-3xl px-4">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">FAQ</span>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Frequently asked</h2>
          </div>
          <div className="mt-10 space-y-3">
            {faq.map((item, i) => (
              <details
                key={i}
                className="group glass-panel rounded-2xl px-5 py-4 transition-all open:bg-card/80"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                  {item.q}
                  <ChevronRight className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Footer */}
      <footer id="contact" className="border-t border-border bg-black/40 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 text-xl font-bold">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
                <Skull className="h-5 w-5" />
              </span>
              MUNDO PERDIDO
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Your Rust home since 2017. Nine years of wipes, raids, and clutches — join the Discord and get in the next fight.
            </p>
            <a
              href="#"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#5865F2] px-5 py-3 text-sm font-bold text-white transition-transform hover:scale-105"
            >
              <MessageCircle className="h-4 w-4" /> Join our Discord
            </a>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Servers</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#servers" className="hover:text-primary">5X Max 4</a></li>
              <li><a href="#servers" className="hover:text-primary">5X Solo/Duo</a></li>
              <li><a href="#servers" className="hover:text-primary">10X Max 5</a></li>
              <li><a href="#servers" className="hover:text-primary">Vanilla</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Community</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/leaderboard" className="hover:text-primary">Leaderboard</Link></li>
              <li><Link to="/arquitetura" className="hover:text-primary">Arquitetura</Link></li>
              <li><a href="#plans" className="hover:text-primary">Shop</a></li>
              <li><a href="#faq" className="hover:text-primary">Rules</a></li>
              <li><a href="#contact" className="hover:text-primary">Report a cheater</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-6xl border-t border-border px-4 pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} MUNDO PERDIDO. Not affiliated with Facepunch Studios. Rust © Facepunch.
        </div>
      </footer>
    </div>
  );
}
