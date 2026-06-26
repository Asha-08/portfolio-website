import React from "react";

const Skills = () => {
  return (
    <section
      className="px-6 max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl mt-24 mb-24 scroll-mt-24"
      id="skills"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white inline-block relative pb-2">
          Skills & Expertise
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-4 text-sm md:text-base max-w-2xl mx-auto">
          My technical proficiency and the tools I use to build seamless digital
          experiences.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white dark:bg-card-dark rounded-2xl p-8 border border-gray-200 dark:border-white/5 shadow-lg hover:border-primary/30 transition-colors group">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <span className="material-icons text-3xl">code</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Frontend
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Building responsive and interactive user interfaces.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "JavaScript (ES6+)",
              "Shadcn/ui",
              "Tailwind CSS",
              "HTML5 & CSS3",
              "Responsive Design",
              "API Integration",
              "Forms & Validation",
              
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 rounded-lg text-xs border border-gray-100 dark:border-white/10 hover:border-primary/50 hover:text-primary transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-white dark:bg-card-dark rounded-2xl p-8 border border-gray-200 dark:border-white/5 shadow-lg hover:border-secondary/30 transition-colors group">
          <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
            <span className="material-icons text-3xl">dns</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Backend
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Creating robust server-side logic and scalable APIs.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Node.js", "Express.js", "MongoDB","PostgreSQL","Prisma", "Next.js (APIs)"].map(
              (skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 rounded-lg text-xs border border-gray-100 dark:border-white/10 hover:border-secondary/50 hover:text-secondary transition-colors cursor-default"
                >
                  {skill}
                </span>
              )
            )}
          </div>
        </div>
        <div className="bg-white dark:bg-card-dark rounded-2xl p-8 border border-gray-200 dark:border-white/5 shadow-lg hover:border-purple-400/30 transition-colors group">
          <div className="w-14 h-14 rounded-xl bg-purple-400/10 flex items-center justify-center text-purple-400 mb-6 group-hover:bg-purple-400 group-hover:text-white transition-all duration-300">
            <span className="material-icons text-3xl">build</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Tools
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            Software and tools that streamline my development workflow.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Git",
              "GitHub",
              "VS Code",
              "Figma",
              "Vercel",
              "Netlify",
              "Postman (Familiar)",
            ].map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300 rounded-lg text-xs border border-gray-100 dark:border-white/10 hover:border-purple-400/50 hover:text-purple-400 transition-colors cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
