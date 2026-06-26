import React from "react";

const About = () => {
  return (
    <section
      className="px-6 max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl mt-12 scroll-mt-24"
      id="about"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white inline-block relative pb-2">
          About Me
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
        </h2>
      </div>
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-5/12 relative flex justify-center">
          <div className="relative w-60 h-60 md:w-72 md:h-72">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"></div>
            <div className="w-full h-full rounded-full border-4 border-white/10 overflow-hidden shadow-2xl relative z-10">
              <img
                alt="Amina Akther Asha"
                className="w-full h-full object-cover"
                src="/Amina_image.png"
              />
            </div>
          </div>
        </div>
        <div className="lg:w-7/12 space-y-8">
          <div className="space-y-4 text-center lg:text-left">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-secondary to-primary">
              I'm Amina Akther Asha
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm md:text-base">
              I am a BSc in CSE student at Tejgaon College, National University.
              I create web applications using React, Node.js, Express.js,
              MongoDB, and Next.js. I focus on building clean, responsive, and
              user-friendly interfaces, as well as efficient backend solutions.
            </p>
          </div>
          <div className="space-y-4">
            <div className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-card-dark p-4 transition-all hover:border-primary/50">
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-icons">web</span>
                </div>
                <span className="text-gray-800 dark:text-gray-200 font-medium">
                  Web Application Development
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-card-dark p-4 transition-all hover:border-secondary/50">
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                  <span className="material-icons">storage</span>
                </div>
                <span className="text-gray-800 dark:text-gray-200 font-medium">
                  Backend Development
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-card-dark p-4 transition-all hover:border-purple-400/50">
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-10 h-10 rounded-lg bg-purple-400/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-400 group-hover:text-white transition-colors">
                  <span className="material-icons">layers</span>
                </div>
                <span className="text-gray-800 dark:text-gray-200 font-medium">
                  Fullstack Web Development
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
