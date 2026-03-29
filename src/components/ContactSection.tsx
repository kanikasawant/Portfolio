import { Mail, MapPin, Github, Linkedin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-4">Contact</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
          Let's work<br />
          <span className="text-muted-foreground">Together.</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto">
          Have a project in mind or just want to say hello? I'd love to hear from you.
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-16">
          <a href="mailto:hello@example.com" className="flex items-center gap-3 px-6 py-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
            <Mail size={20} className="text-primary" />
            <span className="text-foreground">sawantkannu024@gmail.com</span>
          </a>
          <div className="flex items-center gap-3 px-6 py-4 rounded-xl bg-card border border-border">
            <MapPin size={20} className="text-primary" />
            <span className="text-foreground">Mumbai , Maharashtra</span>
          </div>
        </div>

        <div className="flex justify-center gap-4">
<a 
  href="https://github.com/kanikasawant" 
  target="_blank" 
  rel="noopener noreferrer"
  className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
>
  <Github size={20} />
</a>
<a 
  href="https://www.linkedin.com/in/kanika-sawant-72573b280/" 
  target="_blank" 
  rel="noopener noreferrer"
  className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
>
  <Linkedin size={20} />
</a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
