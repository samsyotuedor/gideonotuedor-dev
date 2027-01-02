import { SectionHeading } from "@/components/SectionHeading";

const principles = [
  {
    index: "01",
    title: "Ship reliably through automation",
    body: "Good architecture shows up at release time. I standardize CI/CD pipelines, preview environments, and automated checks so teams deploy frequently with fewer surprises.",
    proof: "35% fewer release issues across production deployments at Complustech.",
  },
  {
    index: "02",
    title: "Design systems that compound speed",
    body: "Consistent UI primitives eliminate repetitive rework. I build accessible, composable component libraries that align designers and engineers around one source of truth.",
    proof: "25% faster feature development and 30% time saved on reusable LMS components.",
  },
  {
    index: "03",
    title: "Performance is a product feature",
    body: "Users feel latency before they notice polish. I optimize rendering, asset delivery, and state management to keep data-dense applications crisp on every device.",
    proof: "40% faster page load times on the Venus learning platform.",
  },
];

export function ImpactSection() {
  return (
    <section id="approach" className="section-padding border-y border-border bg-card/40">
      <div className="container-custom">
        <SectionHeading
          index="05"
          eyebrow="How I work"
          title={
            <>
              Engineering principles backed by{" "}
              <span className="text-gradient">outcomes</span>
            </>
          }
          description="Practical standards developed across five years of building and leading production web teams."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {principles.map((p) => (
            <div
              key={p.index}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 hover:border-primary/40 transition-colors"
            >
              <p className="text-xs font-semibold tabular-nums text-primary">{p.index}.</p>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">
                {p.body}
              </p>
              <p className="mt-6 border-t border-border pt-4 text-xs font-medium text-foreground">
                {p.proof}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
