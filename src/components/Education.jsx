import React from "react";

const Education = () => {
  return (
    <section
      className="px-6 max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl mt-24 mb-24 scroll-mt-24"
      id="education"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white inline-block relative pb-2">
          Education & Training
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-4 text-sm md:text-base max-w-2xl mx-auto">
          My academic journey and professional training.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8">
        <div className="relative border-l-2 border-primary/30 ml-4 md:ml-0 pl-8 pb-4">
          {/* Timeline Dot */}
          <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_rgba(168,85,247,0.5)] border-2 border-white dark:border-background-dark"></div>

          <div className="group relative bg-white dark:bg-card-dark rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-white/5 shadow-lg hover:border-primary/30 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                  Programming Hero
                </h3>
                <p className="text-primary font-medium">
                  Complete Web Development
                </p>
              </div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
                Batch 12
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <span className="material-icons text-primary text-sm">
                  workspace_premium
                </span>
                <span className="font-semibold text-sm md:text-base">
                  Professional Training
                </span>
              </div>

              <div className="pt-2 border-t border-gray-100 dark:border-white/5">
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-2">
                  <span className="material-icons text-xs">auto_awesome</span>
                  Skills Gained / Key Learnings:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "JavaScript",
                    "TypeScript",
                    "React",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "PostgreSQL",
                    "Prisma",
                    "Stripe Payment Integration",
                    "HTML5",
                    "CSS3",
                    "Tailwind CSS",
                  ].map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-full text-xs font-medium text-gray-600 dark:text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
          </div>
        </div>

        <div className="relative border-l-2 border-primary/30 ml-4 md:ml-0 pl-8 pb-12">
          {/* Timeline Dot */}
          <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_rgba(168,85,247,0.5)] border-2 border-white dark:border-background-dark"></div>

          <div className="group relative bg-white dark:bg-card-dark rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-white/5 shadow-lg hover:border-primary/30 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                  Bachelor of Science (BSc) in Computer Science & Engineering
                </h3>
                <p className="text-primary font-medium">Tejgaon College</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm italic">
                  National University, Bangladesh
                </p>
              </div>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/20">
                2022 - Present
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <span className="material-icons text-primary text-sm">
                  school
                </span>
                <span className="font-semibold text-sm md:text-base">
                  Undergraduate Program
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <span className="material-icons text-secondary text-sm">
                  update
                </span>
                <span className="text-sm md:text-base">
                  Status: 4th Year / Final Year
                </span>
              </div>
            </div>

            {/* Background Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
