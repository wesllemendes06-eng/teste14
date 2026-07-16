import { ArrowRight, Cpu, Database, Globe2, Radio, ServerCog, ShieldCheck, Workflow } from "lucide-react";
import { Link } from "@tanstack/react-router";

const layers = [
  {
    title: "Frontend",
    subtitle: "TanStack Start",
    description: "Interface responsiva, rotas SSR/CSR, painel de servidores, leaderboard e loja.",
    icon: Workflow,
    accent: "from-primary/20 to-orange-500/10",
  },
  {
    title: "API Backend",
    subtitle: "Server Functions / Hono / Fastify",
    description: "Endpoints para servidores, leaderboard, checkout e eventos de status.",
    icon: ServerCog,
    accent: "from-sky-500/20 to-cyan-500/10",
  },
  {
    title: "RCON Worker",
    subtitle: "Daemon persistente",
    description: "Conexões contínuas com cada servidor Rust para coletar kills e enviar updates em tempo real.",
    icon: Cpu,
    accent: "from-emerald-500/20 to-lime-500/10",
  },
  {
    title: "Persistência",
    subtitle: "Postgres",
    description: "Armazena kills, players, pedidos e histórico de sessões para alimentar a experiência.",
    icon: Database,
    accent: "from-violet-500/20 to-fuchsia-500/10",
  },
];

const externalServices = [
  {
    title: "BattleMetrics",
    description: "Status de servidores, players online e metadados de partidas.",
    icon: Radio,
  },
  {
    title: "Steam OpenID",
    description: "Autenticação segura para login e identificação de perfil.",
    icon: ShieldCheck,
  },
  {
    title: "Gateway de pagamento",
    description: "Processamento de pedidos VIP e confirmação de assinatura.",
    icon: Globe2,
  },
];

const endpoints = [
  { label: "/api/servers", detail: "status, slots e mapas" },
  { label: "/api/leaderboard", detail: "ranking semanal e geral" },
  { label: "/api/checkout", detail: "criação de pedido VIP" },
  { label: "/ws/kills", detail: "live feed de mortes" },
];

export function ArchitectureShowcase({ compact = false }: { compact?: boolean }) {
  return (
    <div className="mt-10 space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        {layers.map((layer, index) => {
          const Icon = layer.icon;
          return (
            <div
              key={layer.title}
              className="rounded-3xl border border-border bg-card/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]"
              style={{ animation: `float-in 0.5s ease-out ${index * 0.08}s both` }}
            >
              <div className={`inline-flex rounded-2xl bg-gradient-to-br ${layer.accent} p-3`}>
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-primary">{layer.subtitle}</p>
              <h3 className="mt-2 text-xl font-semibold">{layer.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{layer.description}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-border bg-black/20 p-6">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-primary">
              Fluxo principal
            </span>
          </div>
          <div className="mt-5 space-y-4">
            {[
              { label: "Frontend", text: "Consome dados em tempo real e dispara ações de compra ou login." },
              { label: "API", text: "Expõe endpoints e orquestra chamadas para o worker e integrações externas." },
              { label: "Worker", text: "Recebe eventos do Rust e alimenta a base, o websocket e o leaderboard." },
            ].map((step, index) => (
              <div key={step.label} className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card/30 p-4">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                  {index + 1}
                </div>
                <div>
                  <p className="font-semibold">{step.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card/70 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Integrações externas</p>
          <div className="mt-5 space-y-3">
            {externalServices.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="flex items-start gap-3 rounded-2xl border border-border/70 bg-background/70 p-4">
                  <div className="rounded-xl bg-primary/10 p-2">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{service.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="rounded-3xl border border-border bg-card/70 p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Endpoints planejados</p>
              <h3 className="mt-2 text-xl font-semibold">API e eventos em tempo real</h3>
            </div>
            <Link to="/arquitetura" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]">
              Ver visão completa <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {endpoints.map((endpoint) => (
              <div key={endpoint.label} className="rounded-2xl border border-border/70 bg-background/60 p-4">
                <p className="font-mono text-sm font-semibold text-primary">{endpoint.label}</p>
                <p className="mt-2 text-sm text-muted-foreground">{endpoint.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
