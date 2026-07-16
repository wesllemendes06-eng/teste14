const plans = [
  { name: "Supporter", price: "R$ 15", period: "/mo", perks: ["VIP queue skip", "Custom chat color", "Discord role"], featured: false },
  { name: "Elite", price: "R$ 39", period: "/mo", perks: ["All Supporter perks", "Skin box weekly", "+2 auth on TC", "Recycler @ base"], featured: true },
  { name: "Legend", price: "R$ 79", period: "/mo", perks: ["All Elite perks", "Home teleport", "Extra stash slot", "Priority support"], featured: false },
];

export function PlansSection() {
  return (
    <section id="plans" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Support the servers</span>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Pick your tier</h2>
          <p className="mt-4 text-muted-foreground">
            No pay-to-win. Perks are quality-of-life only — keeping the wipe skill-based and honest.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative overflow-hidden rounded-3xl border p-8 transition-transform hover:-translate-y-1 ${
                p.featured
                  ? "border-primary/60 bg-gradient-to-b from-primary/15 to-transparent shadow-[var(--glow-orange)]"
                  : "border-border bg-card/60"
              }`}
            >
              {p.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-primary-foreground">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-2xl font-bold uppercase">{p.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-5xl font-bold">{p.price}</span>
                <span className="text-sm text-muted-foreground">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/20 text-primary">✓</span>
                    {perk}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full rounded-xl py-3 text-sm font-bold transition-transform hover:scale-[1.02] ${
                  p.featured
                    ? "bg-primary text-primary-foreground"
                    : "glass-panel hover:bg-white/10"
                }`}
              >
                Get {p.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
