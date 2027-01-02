import javascriptLogo from "@/assets/skills/javascript.svg";
import typescriptLogo from "@/assets/skills/typescript.svg";
import reactLogo from "@/assets/skills/react.svg";
import nextjsLogo from "@/assets/skills/nextjs.svg";
import vueLogo from "@/assets/skills/vue.svg";
import nodeLogo from "@/assets/skills/nodejs.svg";
import tailwindLogo from "@/assets/skills/tailwind.svg";
import gitLogo from "@/assets/skills/git.svg";

const tech = [
  { name: "TypeScript", logo: typescriptLogo },
  { name: "React", logo: reactLogo },
  { name: "Next.js", logo: nextjsLogo },
  { name: "Vue.js", logo: vueLogo },
  { name: "Node.js", logo: nodeLogo },
  { name: "JavaScript", logo: javascriptLogo },
  { name: "Tailwind CSS", logo: tailwindLogo },
  { name: "Git", logo: gitLogo },
];

/** Subtle continuous marquee divider displaying core engineering stack. */
export function TechStrip() {
  const items = [...tech, ...tech];
  return (
    <section
      aria-label="Core technologies"
      className="border-b border-border bg-card/40 py-5"
    >
      <div className="container-custom flex items-center gap-8">
        <p className="hidden md:block shrink-0 text-xs font-medium text-muted-foreground whitespace-nowrap">
          Core stack
        </p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
            {items.map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
              >
                <img
                  src={t.logo}
                  alt=""
                  className="h-5 w-5 opacity-75 grayscale transition-all duration-150 hover:opacity-100 hover:grayscale-0"
                  loading="lazy"
                />
                <span className="whitespace-nowrap">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
