import { Code, Palette, Zap } from "lucide-react";

const highlights = [
  { icon: Code, title: "Clean Code", description: "Writing maintainable, scalable solutions" },
  { icon: Palette, title: "Design Eye", description: "Crafting intuitive user experiences" },
  { icon: Zap, title: "Performance", description: "Optimizing for speed and efficiency" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-4">About Me</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-8">
          Turning ideas into<br />
          <span className="text-muted-foreground">reality.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Code . Create . Elevate . 
              I'm a developer who loves building beautiful, functional web applications. 
              With a focus on modern technologies and best practices, I create solutions 
              that are both elegant and performant.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, 
              contributing to open source, or sharing knowledge with the community.
            </p>
          </div>
          <div className="space-y-6">
            {highlights.map((item) => (
              <div key={item.title} className="flex gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
