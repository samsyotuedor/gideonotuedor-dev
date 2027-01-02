import { SectionHeading } from "@/components/SectionHeading";

const skillCategories = [
  {
    title: "Frontend Engineering",
    skills: ["TypeScript", "JavaScript (ES6+)", "React", "Next.js", "Vue 3 & Pinia"],
  },
  {
    title: "Backend & Data",
    skills: ["Node.js", "REST APIs", "GraphQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "UI & Design Systems",
    skills: ["Tailwind CSS", "Component Libraries", "Sass / SCSS", "Figma", "Accessibility"],
  },
  {
    title: "Delivery & Leadership",
    skills: ["CI/CD Pipelines", "Git & Code Reviews", "System Architecture", "Agile Execution", "Mentoring"],
  },
];

export function SkillsPreview() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          index="04"
          eyebrow="Expertise"
          title={
            <>
              The tools behind <span className="text-gradient">the work</span>
            </>
          }
          link={{ to: "/skills", label: "All skills" }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="border-t border-border pt-6">
              <h3 className="text-base font-semibold text-foreground">
                {category.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
