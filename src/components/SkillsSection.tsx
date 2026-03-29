const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Html/Css" , ],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Python", "MongoDB", "REST APIs", "Flask" , "SQLite"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "GitHub", "Figma" , "DB Browser for SQLite" , "Browser DevTools"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-4">Skills</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-16">
          Tech I work<br />
          <span className="text-muted-foreground">with.</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="p-8 rounded-2xl bg-card border border-border">
              <h3 className="font-heading text-xl font-semibold mb-6 text-primary">{category.title}</h3>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
