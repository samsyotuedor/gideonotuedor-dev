import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, RotateCw, X } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

import projectVenusImg from "@/assets/projects/project-venus.png";
import productdriveImg from "@/assets/projects/productdrive.png";
import quiverImg from "@/assets/projects/quiver.png";
import quizBuilderImg from "@/assets/projects/quiz-builder.png";

type Category = "All" | "Enterprise SaaS" | "EdTech" | "E-commerce" | "FinTech";

interface ProjectGalleryItem {
  label: string;
  src: string;
}

interface ShowcaseProject {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  organization: string;
  role: string;
  summary: string;
  description: string;
  tech: string[];
  features: string[];
  impact: string;
  image: string;
  gallery?: ProjectGalleryItem[];
  href?: string;
}

const categories: Category[] = ["All", "Enterprise SaaS", "EdTech", "E-commerce", "FinTech"];

const CHURCHPLUS_OVERVIEW_IMG = "/assets/aistudio/image_4eeaf178.png";
const CHURCHPLUS_ANALYTICS_IMG = "/assets/aistudio/image_745fbf5e.png";

const projects: ShowcaseProject[] = [
  {
    id: "churchplus",
    title: "Churchplus",
    category: "Enterprise SaaS",
    organization: "Complustech",
    role: "Lead Engineer & CTO",
    summary:
      "Multi-tenant church management platform unifying membership directories, attendance analytics, messaging, and financial reporting.",
    description:
      "Architected core modules and led engineering delivery for Churchplus, supporting organizations with member tracking, first-timer workflows, automated communication, and financial oversight inside a unified dashboard.",
    tech: ["Vue 3", "Vuex", "Element Plus", "Node.js"],
    features: [
      "Overview KPIs & quick actions",
      "Attendance trends & member demographics",
      "Upcoming events & celebrants tracking",
    ],
    impact: "35% fewer release issues via CI/CD",
    image: CHURCHPLUS_OVERVIEW_IMG,
    gallery: [
      { label: "Dashboard", src: CHURCHPLUS_OVERVIEW_IMG },
      { label: "Analytics", src: CHURCHPLUS_ANALYTICS_IMG },
    ],
    href: "https://my.churchplus.co",
  },
  {
    id: "venus-lms",
    title: "Venus Learning Management System",
    category: "EdTech",
    organization: "Venus",
    role: "Full-Stack Developer",
    summary:
      "End-to-end learning platform with live class schedules, course progression tracking, assessments, and student analytics.",
    description:
      "Delivered a complete LMS experience from component library design to production deployment, streamlining lesson tracking, assignments, and live virtual sessions across desktop and mobile.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    features: ["Course & lesson builder", "Performance progress dashboard", "Live session scheduling"],
    impact: "40% faster page load times",
    image: projectVenusImg,
    href: "https://venus-lms.vercel.app/login",
  },
  {
    id: "quiz-builder",
    title: "Quiz Builder",
    category: "EdTech",
    organization: "Independent Product",
    role: "Product Engineer",
    summary:
      "Real-time quiz competition web app built for classrooms with live scoring, leaderboards, and prize workflows.",
    description:
      "Engineered an interactive real-time quiz experience with responsive session controls, instant leaderboard updates, multiple question formats, and streamlined administration.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    features: ["Live leaderboard", "Real-time scoring engine", "Admin competition controls"],
    impact: "Low-latency live classroom sessions",
    image: quizBuilderImg,
    href: "http://quiz-spark-flax.vercel.app/",
  },
  {
    id: "quiver",
    title: "Quiver",
    category: "E-commerce",
    organization: "Client Engagement",
    role: "Frontend Engineer",
    summary:
      "Responsive commerce and engagement workspace focused on fast state transitions, clear insights, and streamlined checkout.",
    description:
      "Built a modular Vue 3 storefront and dashboard architecture with Pinia state management, crisp typography, and optimized client-side caching.",
    tech: ["Vue 3", "Pinia", "Tailwind CSS"],
    features: ["Modular catalog & insights", "Client-side state architecture", "Responsive mobile workflows"],
    impact: "Streamlined navigation & load speed",
    image: quiverImg,
  },
  {
    id: "payment-reminder",
    title: "Payment Reminder",
    category: "FinTech",
    organization: "Independent Tool",
    role: "Full-Stack Developer",
    summary:
      "Automated invoice tracking and reminder platform helping teams monitor receivables and improve cash-flow predictability.",
    description:
      "Designed and built an invoice operations tool enabling small businesses to schedule automated notifications, track overdue balances, and review payment trends.",
    tech: ["React", "Node.js", "MongoDB"],
    features: ["Invoice status tracking", "Automated reminder schedules", "Receivables reporting"],
    impact: "Automated manual follow-up workflows",
    image: productdriveImg,
  },
];

interface Interactive3DImageProps {
  src: string;
  alt: string;
  isLead: boolean;
  onSpinComplete?: () => void;
}

function Interactive3DProjectImage({ src, alt, isLead }: Interactive3DImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spinCount, setSpinCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 18;
    const rotateX = -((e.clientY - centerY) / (rect.height / 2)) * 14;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleClick = () => {
    setSpinCount((c) => c + 1);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={`Rotate ${alt} 360 degrees`}
      style={{ perspective: "1200px" }}
      className={`relative w-full overflow-hidden border-b border-border bg-secondary cursor-pointer select-none ${
        isLead ? "aspect-[16/9]" : "aspect-[16/10]"
      }`}
    >
      <motion.div
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y + spinCount * 360,
          scale: isHovered ? 1.03 : 1,
        }}
        transition={{
          rotateY: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
          rotateX: { type: "spring", stiffness: 180, damping: 20 },
          scale: { duration: 0.25 },
        }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top"
        />
        <motion.div
          animate={{ opacity: isHovered ? 0.35 : 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/25 to-white/0"
        />
      </motion.div>

      <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 backdrop-blur-sm border border-border px-2.5 py-1 text-[11px] font-medium text-foreground shadow-sm">
        <RotateCw size={12} className="text-primary" />
        Click to rotate 360°
      </div>
    </div>
  );
}

export function ProjectsPreview() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);
  const [galleryIndexes, setGalleryIndexes] = useState<Record<string, number>>({});

  const getActiveImage = (project: ShowcaseProject) => {
    if (!project.gallery?.length) return project.image;
    return project.gallery[galleryIndexes[project.id] ?? 0]?.src ?? project.image;
  };

  const setGalleryIndex = (projectId: string, idx: number) => {
    setGalleryIndexes((prev) => ({ ...prev, [projectId]: idx }));
  };

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          index="01"
          eyebrow="Selected work"
          title={
            <>
              Projects I&apos;ve <span className="text-gradient">built</span>
            </>
          }
          description="Tilt on hover or click any project image for a full 360° 3D rotation."
          link={{ to: "/projects", label: "All projects" }}
        />

        {/* Interactive filter tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap items-center gap-2 border-b border-border pb-4"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? "btn-gradient shadow-md shadow-primary/20"
                    : "border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Dynamic Bento Grid with 3D rotating project images */}
        <div
          className={`grid gap-6 ${
            activeCategory === "All"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {filteredProjects.map((project, index) => {
            const isLead = activeCategory === "All" && index === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-colors duration-200 hover:border-primary/40 ${
                  isLead ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div className="relative">
                  <Interactive3DProjectImage
                    src={getActiveImage(project)}
                    alt={`${project.title} screenshot`}
                    isLead={isLead}
                  />
                  {project.gallery && project.gallery.length > 1 && (
                    <div
                      className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1 rounded-full bg-background/85 backdrop-blur-sm border border-border p-1 shadow-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.gallery.map((item, idx) => {
                        const isSelected = (galleryIndexes[project.id] ?? 0) === idx;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => setGalleryIndex(project.id, idx)}
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                              isSelected
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-medium text-muted-foreground">
                      {project.category}
                      <span className="mx-2" aria-hidden="true">·</span>
                      {project.organization}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Open ${project.title} details`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ArrowUpRight size={18} />
                    </button>
                  </div>

                  <h3
                    className={`mt-2.5 font-bold tracking-tight text-foreground ${
                      isLead ? "text-2xl md:text-3xl" : "text-xl"
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>

                  <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 text-xs text-muted-foreground">
                    <span>{project.tech.join(" · ")}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="font-medium text-primary hover:underline underline-offset-4"
                    >
                      View case study
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case-Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 md:p-8 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-border bg-background shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground backdrop-blur-sm hover:bg-secondary transition-colors"
              >
                <X size={18} />
              </button>

              <div className="relative">
                <Interactive3DProjectImage
                  src={getActiveImage(selectedProject)}
                  alt={`${selectedProject.title} preview`}
                  isLead={true}
                />
                {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                  <div
                    className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1 rounded-full bg-background/90 backdrop-blur-sm border border-border p-1 shadow-sm"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {selectedProject.gallery.map((item, idx) => {
                      const isSelected = (galleryIndexes[selectedProject.id] ?? 0) === idx;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setGalleryIndex(selectedProject.id, idx)}
                          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                            isSelected
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="p-6 md:p-10">
                <p className="text-xs font-medium text-muted-foreground">
                  {selectedProject.category}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {selectedProject.organization}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {selectedProject.role}
                </p>

                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl md:text-3xl font-bold tracking-tight text-foreground"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-muted-foreground max-w-2xl">
                  {selectedProject.description}
                </p>

                <div className="mt-8 grid gap-8 border-t border-border pt-6 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Key capabilities</p>
                    <ul className="mt-3 space-y-2 text-sm text-foreground">
                      {selectedProject.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span className="text-primary" aria-hidden="true">—</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Outcome</p>
                      <p className="mt-1.5 text-sm font-medium text-foreground">
                        {selectedProject.impact}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Stack</p>
                      <p className="mt-1.5 text-xs text-foreground">
                        {selectedProject.tech.join(" · ")}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex h-10 items-center justify-center rounded-full border border-border px-5 text-sm font-medium text-foreground hover:border-primary/40 transition-colors"
                  >
                    Close
                  </button>
                  {selectedProject.href && (
                    <a
                      href={selectedProject.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full btn-gradient px-6 text-sm font-medium shadow-md shadow-primary/20"
                    >
                      Visit live product
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
