import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Boxes, Cpu, Database, Globe2, Radio, ServerCog, ShieldCheck, Workflow } from "lucide-react";
import { ArchitectureShowcase } from "@/components/ArchitectureShowcase";

export const Route = createFileRoute("/arquitetura")({
  component: ArquiteturaPage,
});

function ArquiteturaPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden border-b border-border py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(255,126,17,0.18),_transparent_42%)]" />
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4">
          <Link to="/" className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-card/70 px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Voltar para o site
          </Link>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Visão da plataforma</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Arquitetura proposta para o projeto Rust</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              O frontend continua no TanStack Start, enquanto o backend é organizado em APIs, worker persistente e integrações externas para manter o gameplay, o leaderboard e a loja sincronizados.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <ArchitectureShowcase compact={false} />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-border bg-card/70 p-6">
            <div className="flex items-center gap-2">
              <Boxes className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Componentes principais</h2>
            </div>
            <div className="mt-5 space-y-3">
              {[
                { title: "Frontend", text: "Painel público com servers, leaderboard, loja, login e live feed." },
                { title: "API", text: "Responsável por servir dados e orquestrar ações de compra, status e autenticação." },
                { title: "Worker", text: "Mantém conexão com o servidor Rust e publica eventos de kills e jogadores." },
                { title: "Banco", text: "Centraliza histórico de kills, vendas, contas e rankings." },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-border/70 bg-background/70 p-4">
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-black/20 p-6">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Roadmap de implementação</h2>
            </div>
            <div className="mt-5 space-y-3">
              {[
                "Criar endpoints mínimos de status e leaderboard.",
                "Conectar o worker ao servidor Rust e publicar eventos para o frontend.",
                "Adicionar autenticação via Steam OpenID e checkout para VIP.",
                "Expor uma camada de WebSocket para live kills e atualizações em tempo real.",
              ].map((step) => (
                <div key={step} className="flex gap-3 rounded-2xl border border-border/70 bg-card/30 p-4">
                  <div className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  <p className="text-sm text-muted-foreground">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
