import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Waste-On-Wheels (WOW)",
    description: "WOW (Waste on Wheels) is a smart waste management system that uses AI, IoT, and a mobile app for efficient waste collection and recycling. It connects users with recyclers and promotes sustainable practices through rewards and data-driven insights.",
    tags: ["React", "Node.js", "Python"],
    image: "https://images.unsplash.com/photo-1635691315495-ff39debe5764?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    github:"https://github.com/kanikasawant/Waste-On-Wheels",
    
  },
  {
    title: "Employee Management App",
    description: "Employee Management System is a Python app using Tkinter and SQLite to manage employee data, attendance, and performance.It helps add, delete, and track employee records in an organized way.",
    tags: ["Python", "Tkinter", "SQLite"],
    image: "https://plus.unsplash.com/premium_photo-1661414415246-3e502e2fb241?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    github:"https://github.com/kanikasawant/Employee_Mang",
  },

   {
    title: "BudgetMate - Finance Tracker",
    description: "A simple Personal Finance Tracker that helps users record income and expenses, manage transactions, and track spending.It also provides basic analysis through charts to help users understand and control their finances better.",
    tags: ["Python", "Tkinter", "SQLite" , "Matplolib"],
    image: "https://plus.unsplash.com/premium_photo-1661611270994-637a2a80a309?q=80&w=1194&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    github:"https://github.com/kanikasawant/Finance-Tracker",
  },
    {
    title: "NourishNet - FoodWaste reduction system (on going project)",
    description: "Developed NourishNet, a platform aimed at reducing food waste by connecting donors with those in need while promoting efficient food distribution. It also provides intelligent recommendations to help users make better nutritional choices and improve overall food accessibility.",
    tags: ["React", "Node.js", "Express.js" , "MongoDB","FastAPI"],
    image: "https://plus.unsplash.com/premium_photo-1683141173692-aba4763bce41?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    github:"https://github.com/kanikasawant/nourishnet-frontend",
    live: "https://nourishnet-frontend.vercel.app"
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-primary font-heading text-sm tracking-[0.3em] uppercase mb-4">Projects</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold mb-16">
          Selected<br />
          <span className="text-muted-foreground">work.</span>
        </h2>
        <div className="grid gap-8">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="group grid md:grid-cols-2 gap-8 p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className={`overflow-hidden rounded-xl ${i % 2 === 1 ? "md:order-2" : ""}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="font-heading text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-heading px-3 py-1 rounded-full bg-primary/10 text-primary">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                <a href={project.github} target="_blank" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Github size={16} /> Code
                  </a>
  {project.live && (
    <a 
      href={project.live} 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
    >
      <ExternalLink size={16} /> Live Demo
    </a>
  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
