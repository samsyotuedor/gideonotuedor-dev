import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const CALENDLY_USERNAME = "gideon-otuedor";

const bookingOptions = [
  {
    title: "Introductory Chat",
    duration: "15 min",
    description:
      "A quick conversation to explore role fit, project scope, or advisory needs.",
    href: `https://calendly.com/${CALENDLY_USERNAME}/15min-chat`,
  },
  {
    title: "Discovery Call",
    duration: "30 min",
    description:
      "Walk through product goals, timeline, and engineering requirements for your build.",
    href: `https://calendly.com/${CALENDLY_USERNAME}/30min-discovery`,
  },
  {
    title: "Technical Consultation",
    duration: "60 min",
    description:
      "Focused session on architecture review, frontend performance, or team scaling.",
    href: `https://calendly.com/${CALENDLY_USERNAME}/60min-consultation`,
  },
];

export function BookingSection() {
  return (
    <section id="booking" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          index="06"
          eyebrow="Book a meeting"
          title={
            <>
              Let&apos;s <span className="text-gradient">talk</span>
            </>
          }
          description="Pick a time that works for you to discuss a role, new product build, or technical advisory engagement."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {bookingOptions.map((option) => (
            <div
              key={option.title}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
            >
              <p className="text-xs font-medium tabular-nums text-primary">
                {option.duration} · Video call
              </p>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground">
                {option.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {option.description}
              </p>
              <a
                href={option.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-border bg-background text-sm font-medium text-foreground transition-colors duration-150 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <span>Reserve time</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
