import { createFileRoute } from "@tanstack/react-router";
import { PlansSection } from "@/components/PlansSection";

export const Route = createFileRoute("/loja")({
  component: LojaPage,
});

function LojaPage() {
  return (
    <main className="min-h-screen bg-background pt-32 text-foreground">
      <PlansSection />
    </main>
  );
}
