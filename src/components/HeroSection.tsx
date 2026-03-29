import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-6">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center max-w-4xl">
        <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-6 animate-fade-in">
          Welcome to Kanika's Portfolio
        </p>
        <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 animate-fade-in" style={{ animationDelay: "0.15s", opacity: 0 }}>
          I build things
          <span className="block text-primary">for the web.</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: "0.3s", opacity: 0 }}>
          A passionate developer crafting digital experiences with clean code and thoughtful design.
        </p>
        <div className="flex gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.45s", opacity: 0 }}>
          <a href="#projects" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-heading font-medium hover:opacity-90 transition-opacity">
            View My Work
          </a>
          <a href="#contact" className="border border-border px-8 py-3 rounded-lg font-heading font-medium text-foreground hover:bg-secondary transition-colors">
            Get in Touch
          </a>
        </div>
      </div>

      <a href="#about" className="absolute bottom-12 animate-bounce text-muted-foreground hover:text-primary transition-colors">
        <ArrowDown size={24} />
      </a>
    </section>
  );
};

export default HeroSection;
