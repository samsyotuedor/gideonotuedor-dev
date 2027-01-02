import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  link?: { to: string; label: string };
}

/** Shared section header styled in Poppins with gradient accents. */
export function SectionHeading({ index, eyebrow, title, description, link }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-border/60 pb-6"
    >
      <div className="max-w-2xl">
        <p className="mb-2.5 flex items-center gap-2 text-xs font-medium text-primary">
          <span className="tabular-nums">{index}.</span>
          <span aria-hidden="true" className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">{eyebrow}</span>
        </p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-foreground">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {link && (
        <Link
          to={link.to}
          className="group inline-flex shrink-0 items-center gap-2 self-start md:self-auto rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors whitespace-nowrap"
        >
          {link.label}
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </motion.div>
  );
}
