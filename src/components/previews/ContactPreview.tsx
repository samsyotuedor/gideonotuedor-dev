import { Suspense, lazy, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";

const EarthCanvas = lazy(() =>
  import("@/components/canvas/Earth").then((m) => ({ default: m.EarthCanvas }))
);

const EMAIL = "samsyotuedor40@gmail.com";
const PHONE = "+234 708 581 4726";

export function ContactPreview() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="pb-20 md:pb-24">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 md:p-12 lg:p-14">
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-accent/10 blur-[100px]" />

          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-xs font-medium text-primary">Get in touch</p>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-[1.08] text-foreground">
                Have a project in mind?{" "}
                <span className="text-gradient">Let&apos;s build it.</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                I&apos;m open to full-time roles, fractional CTO leadership, and
                select product collaborations worldwide.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3.5 text-sm font-medium shadow-lg shadow-primary/20 whitespace-nowrap"
                >
                  Send a message
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-medium text-foreground hover:border-primary/40 transition-colors whitespace-nowrap"
                >
                  <Mail size={16} />
                  Email me
                </a>
              </div>

              <dl className="mt-9 grid gap-4 sm:grid-cols-2 border-t border-border pt-6">
                <div>
                  <dt className="text-xs text-muted-foreground">Email</dt>
                  <dd className="mt-1 flex items-center gap-2">
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors truncate"
                    >
                      {EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(EMAIL, "email")}
                      aria-label="Copy email address"
                      className="p-1.5 rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    >
                      {copiedField === "email" ? (
                        <Check size={14} className="text-primary" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Phone</dt>
                  <dd className="mt-1 flex items-center gap-2">
                    <a
                      href="tel:+2347085814726"
                      className="text-sm font-medium tabular-nums text-foreground hover:text-primary transition-colors"
                    >
                      {PHONE}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PHONE, "phone")}
                      aria-label="Copy phone number"
                      className="p-1.5 rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                    >
                      {copiedField === "phone" ? (
                        <Check size={14} className="text-primary" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Interactive 3D Rotating Earth Globe */}
            <div className="relative h-[300px] sm:h-[340px] w-full">
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center rounded-2xl border border-border/50 bg-secondary/30 text-sm text-muted-foreground">
                    Loading 3D globe...
                  </div>
                }
              >
                <EarthCanvas />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
