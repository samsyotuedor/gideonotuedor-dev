import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, FileDown, Globe, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ComputersCanvas } from "@/components/canvas";

const ease = [0.22, 1, 0.36, 1] as const;

const socials = [
  { href: "https://github.com/samsyotuedor", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/gideon-otuedor-92447b212", icon: Linkedin, label: "LinkedIn" },
  { href: "https://gideonotuedor-dev.vercel.app", icon: Globe, label: "Portfolio" },
];

const stats = [
  { value: "5+", label: "Years experience" },
  { value: "35%", label: "Fewer release issues" },
  { value: "40%", label: "Faster load times" },
  { value: "25%", label: "Dev time saved" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-16 sm:pt-20 pb-10 lg:pb-12">
      {/* Soft ambient glow & subtle grid */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.35)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />

      <div className="container-custom relative">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-4 sm:gap-6 lg:gap-8 xl:gap-10 items-center">
          {/* Left: Text */}
          <div className="order-2 lg:order-1 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="flex items-center gap-3 mb-4 text-sm text-muted-foreground"
            >
              <span className="text-primary font-semibold whitespace-nowrap">Software Developer &amp; CTO</span>
              <span className="h-px w-8 bg-border shrink-0" />
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <MapPin size={14} /> Lagos, Nigeria
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="text-[2.1rem] sm:text-5xl lg:text-[2.85rem] xl:text-[3.6rem] inline-flex flex-nowrap items-baseline gap-[0.26em] whitespace-nowrap font-bold tracking-tight leading-[1.08] text-foreground"
            >
              <span>Gideon</span>
              <span className="text-gradient">Otuedor</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease }}
              className="mt-4 text-lg sm:text-xl lg:text-[1.35rem] font-medium text-foreground/90 leading-snug"
            >
              Building scalable, interactive 3D &amp; web experiences
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease }}
              className="mt-3 max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed"
            >
              From product strategy to production code — leading engineering teams,
              design systems, and high-performance applications with React, Next.js,
              Vue, and TypeScript.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full btn-gradient px-6 py-3 text-sm font-medium shadow-lg shadow-primary/20 whitespace-nowrap"
              >
                View my work
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur-sm px-6 py-3 text-sm font-medium text-foreground hover:border-primary/40 transition-colors whitespace-nowrap"
              >
                Hire me
              </Link>
              <a
                href="/Gideon-Resume.pdf"
                download="Gideon-Otuedor-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
              >
                <FileDown size={18} />
                Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="mt-6 flex items-center gap-2"
            >
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="group rounded-full border border-border/60 p-2.5 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                >
                  <s.icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: Original 3D Interactive Desktop PC Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease }}
            className="relative order-1 lg:order-2 min-w-0"
          >
            <div className="relative w-full h-[250px] sm:h-[310px] lg:h-[370px] xl:h-[420px]">
              <ComputersCanvas />
            </div>
            <p className="mt-1 text-center text-xs text-muted-foreground">
              Drag to rotate the 3D workstation
            </p>
          </motion.div>
        </div>

        {/* Full-width impact stats row */}
        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-8 lg:mt-10 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border border-y border-border"
        >
          {stats.map((s, idx) => (
            <div
              key={s.label}
              className={`py-5 px-4 ${idx % 2 === 1 ? "border-l border-border md:border-l-0" : ""} first:pl-0`}
            >
              <dt className="text-2xl md:text-3xl font-bold text-gradient tabular-nums">
                {s.value}
              </dt>
              <dd className="mt-1 text-xs md:text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
