import React, { useState } from "react";

// Note: Ensure project1.jpg, project2.jpg, project3.jpg exist in src/assets/
// For now, using placeholders as fallbacks to prevent build errors if images are missing
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/projrct3.png";
import project4 from "../assets/project4.png";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "MedTracker",
      type: "Smart Medicine Management",
      shortDescription:
        "MedTracker Keeps users medicines, reminders, and stocke levels organizes.",
      image: project4,
      overview:
        "MedTracker helps you stay on top of your medicine routine by keeping everything organized in one place. Never miss a dose, run out of stock unexpectedly, or forget your schedule again — MedTracker handles it all so you can focus on your health.",
      features: [
        "Add and manage your medicines with dosage, stock, and dose amount details",
        "Set multiple daily or weekly reminders for each medicine with custom time slots",
        "Mark doses as taken and watch your stock update automatically in real time",
        "Get instant low stock alerts when your medicine is running low",
        "View your complete daily summary from a clean and easy-to-use dashboard",
      ],
      technologies: [
        "Next.js 16 (App Router)",
        "TypeScript",
        "Prisma ORM + PostgreSQL (Neon)",
        "NextAuth v5 (JWT Authentication)",
        " shadcn/ui + Tailwind CSS",
        "Zod + React Hook Form",
        "Vercel (Deployment)",
      ],
      githubClient: "https://github.com/Asha-08/medicine-tracker",
      githubServer: "#",
      liveLink: "https://medicine-tracker-by5v.vercel.app/",
    },
    {
      id: 2,
      title: "Flavor Hub",
      type: "Food Review Platform",
      shortDescription:
        "A web platform where users can explore, review, and rate food items.",
      image: project1,
      overview:
        "Flavor Hub is a comprehensive food review ecosystem designed to connect food enthusiasts with great dining experiences. It allows users to browse diverse cuisines, read authentic reviews, and share their own culinary adventures.",
      features: [
        "User authentication and personalized profiles",
        "Interactive rating and review system",
        "Search and filter by cuisine type or location",
        "Wishlist for tracking must-visit places",
        "Responsive dashboard for food reviewers",
      ],
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "Firebase",
      ],
      githubClient: "https://github.com/Asha-08/local-food-lover-client.git",
      githubServer: "https://github.com/Asha-08/local-food-lover-server.git",
      liveLink: "https://startling-piroshki-bcdfbd.netlify.app/",
    },
    {
      id: 3,
      title: "LoanLink",
      type: "Financial Platform",
      shortDescription:
        "A platform to manage loan applications and related processes.",
      image: project2,
      overview:
        "LoanLink simplifies the financial application process by providing a transparent and efficient management system for both applicants and administrators. It streamlines data collection and status tracking.",
      features: [
        "Multi-step loan application form",
        "Real-time status tracking for applicants",
        "Admin dashboard for application processing",
        "Secure document upload and verification",

      ],
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Stripe",
        "JWT",
      ],
      githubClient: "https://github.com/Asha-08/loanlink-microlink-client.git",
      githubServer: "https://github.com/Asha-08/loanlink-microloan-server.git",
      liveLink: "https://loanlink-microloan.web.app/",
    },
    {
      id: 4,
      title: "CareNest",
      type: "Care Service Platform (Next.js)",
      shortDescription: "A Next.js-based platform for caregiving services.",
      image: project3,
      overview:
        "CareNest is a modern solution for finding and managing caregiving services. Built with Next.js, it offers high performance and SEO benefits to help connect caregivers with those in need.",
      features: [
        "Server-side rendering for optimal performance",
        "Advanced caregiver search and scheduling",
        "Dynamic booking management",
      ],
      technologies: [
        "Next.js",
        "React",
        "Tailwind CSS",

      ],
      githubClient: "https://github.com/Asha-08/care-nest.git",
      githubServer: "#",
      liveLink: "https://care-nest-seven.vercel.app/",
    },
  ];

  return (
    <section
      className="px-6 max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl mt-24 mb-24 scroll-mt-24"
      id="projects"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white inline-block relative pb-2">
          Projects
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-4 text-sm md:text-base max-w-2xl mx-auto">
          A showcase of my recent work, featuring web applications built with
          modern technologies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group bg-white dark:bg-card-dark rounded-2xl border border-gray-200 dark:border-white/5 overflow-hidden shadow-lg hover:border-primary/30 transition-all duration-300"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/400x300?text=" + project.title;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-xs font-medium px-2 py-1 bg-primary/80 rounded-full">
                  {project.type}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-2">
                {project.shortDescription}
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 px-4 py-2 rounded-xl border border-primary text-primary text-sm font-medium hover:bg-primary hover:text-white transition-all active:scale-95"
                >
                  View Details
                </button>
                <a
                  href={project.liveLink}
                  className="flex-1 px-4 py-2 rounded-xl bg-btn-gradient text-white text-sm font-medium text-center shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all active:scale-95"
                >
                  Live Site
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white dark:bg-card-dark w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-white/10 relative animate-in zoom-in-95 duration-300">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-500 hover:text-primary transition-colors z-10"
            >
              <span className="material-icons">close</span>
            </button>

            <div className="p-6 md:p-10 space-y-8">
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {selectedProject.title}
                </h3>
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20">
                  {selectedProject.type}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
                      Overview
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {selectedProject.overview}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-gray-600 dark:text-gray-400 text-sm"
                        >
                          <span className="material-icons text-primary text-[10px] mt-1">
                            circle
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
                      GitHub Repositories
                    </h4>
                    <div className="space-y-3">
                      <a
                        href={selectedProject.githubClient}
                        className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-primary/50 transition-colors group"
                      >
                        <span className="material-icons text-gray-500 group-hover:text-primary">
                          code
                        </span>
                        <div className="text-left">
                          <p className="text-xs font-semibold text-gray-900 dark:text-white">
                            Client Side
                          </p>
                          <p className="text-[10px] text-gray-500">
                            View source code
                          </p>
                        </div>
                      </a>
                      <a
                        href={selectedProject.githubServer}
                        className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-primary/50 transition-colors group"
                      >
                        <span className="material-icons text-gray-500 group-hover:text-primary">
                          storage
                        </span>
                        <div className="text-left">
                          <p className="text-xs font-semibold text-gray-900 dark:text-white">
                            Server Side
                          </p>
                          <p className="text-[10px] text-gray-500">
                            View source code
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
