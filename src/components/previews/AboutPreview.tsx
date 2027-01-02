import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, RotateCw } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Rotating3DCard } from "@/components/Rotating3DCard";
import profileImage from "@/assets/profile-3d.png";

const profileFacts = [
  { label: "Current role", value: "CTO, Complustech" },
  { label: "Experience", value: "5+ years in production" },
  { label: "Focus", value: "SaaS platforms & 3D web" },
  { label: "Location", value: "Lagos, Nigeria" },
];

export function AboutPreview() {
  const [spinCount, setSpinCount] = useState(0);

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          index="03"
          eyebrow="About"
          title={
            <>
              Engineering products that{" "}
              <span className="text-gradient">people rely on</span>
            </>
          }
          link={{ to: "/about", label: "More about me" }}
        />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-center">
          <div>
            <div className="space-y-5 text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl">
              <p>
                I am a{" "}
                <span className="font-semibold text-foreground">
                  Software Developer and Chief Technology Officer
                </span>{" "}
                with over five years of experience designing, building, and scaling
                digital products across React, Next.js, Vue, and TypeScript.
              </p>
              <p>
                Whether architecting a multi-tenant platform from scratch, raising
                engineering velocity through shared component libraries, or
                mentoring developers toward cleaner code reviews, I focus on
                fast interfaces and reliable production releases.
              </p>
            </div>

            <dl className="mt-8 divide-y divide-border border-y border-border">
              {profileFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-6 py-3.5 text-sm"
                >
                  <dt className="text-muted-foreground shrink-0">{fact.label}</dt>
                  <dd className="text-right font-medium text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                Read my story &amp; education
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Interactive 3D Rotating Workspace Image */}
          <div className="flex flex-col items-center">
            <Rotating3DCard className="w-full max-w-md cursor-pointer">
              <motion.div
                onClick={() => setSpinCount((c) => c + 1)}
                animate={{ rotateY: spinCount * 360 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSpinCount((c) => c + 1);
                  }
                }}
                aria-label="Click to rotate workspace image 360 degrees"
                className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
              >
                <img
                  src={profileImage}
                  alt="Gideon Otuedor development workspace"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 backdrop-blur-sm border border-border px-3 py-1 text-xs font-medium text-foreground">
                  <RotateCw size={12} className="text-primary" />
                  Click to spin 360°
                </div>
              </motion.div>
            </Rotating3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
