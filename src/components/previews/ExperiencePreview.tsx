import { SectionHeading } from "@/components/SectionHeading";

const experiences = [
  {
    company: "Complustech",
    period: "Current",
    title: "Chief Technology Officer",
    summary:
      "Directing technical architecture, release reliability, and engineering growth for Churchplus and internal platforms.",
    outcomes: [
      "Reduced production release issues by 35% through automated CI/CD workflows",
      "Cut regression bugs by 25% via structured code reviews and engineering standards",
    ],
  },
  {
    company: "Complustech",
    period: "Prior role",
    title: "Software Developer",
    summary:
      "Built the shared component library and core customer-facing workflows powering daily SaaS operations.",
    outcomes: [
      "Accelerated feature delivery by 25% using a unified design system",
      "Increased user engagement by 20% through UX refinement and performance tuning",
    ],
  },
  {
    company: "Venus (LMS Project)",
    period: "Platform delivery",
    title: "Software Developer",
    summary:
      "Engineered an end-to-end learning management system covering lessons, assignments, live classes, and analytics.",
    outcomes: [
      "Reduced page load times by 40% across core student dashboards",
      "Saved 30% development time by shipping reusable interface primitives",
    ],
  },
];

export function ExperiencePreview() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="text-gradient">made an impact</span>
            </>
          }
          link={{ to: "/experience", label: "Full experience" }}
        />

        <div className="divide-y divide-border border-b border-border">
          {experiences.map((exp) => (
            <article
              key={`${exp.company}-${exp.title}`}
              className="grid gap-5 py-9 md:grid-cols-[200px_1fr_1fr] md:gap-10 transition-colors duration-150"
            >
              <div>
                <p className="text-sm font-semibold text-primary">{exp.company}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {exp.period}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {exp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {exp.summary}
                </p>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {exp.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-primary shrink-0" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
