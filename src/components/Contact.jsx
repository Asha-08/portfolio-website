import React from "react";

const Contact = () => {
  return (
    <section
      className="px-6 max-w-lg mx-auto md:max-w-4xl lg:max-w-6xl mt-24 mb-24 scroll-mt-24"
      id="contact"
    >
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white inline-block relative pb-2">
          Contact Me
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-4 text-sm md:text-base max-w-2xl mx-auto">
          Ready to start a project? Get in touch for a consultation.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <a
          className="group bg-white dark:bg-card-dark rounded-2xl p-6 border border-gray-200 dark:border-white/5 shadow-lg hover:border-primary/50 transition-all duration-300 flex flex-col items-center text-center"
          href="mailto:ashaamina91@gmail.com"
        >
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors mb-4">
            <span className="material-icons text-2xl">email</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Email
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            ashaamina91@gmail.com
          </p>
        </a>
        <a
          className="group bg-white dark:bg-card-dark rounded-2xl p-6 border border-gray-200 dark:border-white/5 shadow-lg hover:border-secondary/50 transition-all duration-300 flex flex-col items-center text-center"
          href="tel:+8801621829947"
        >
          <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors mb-4">
            <span className="material-icons text-2xl">phone</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Phone
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            +880 1621829947
          </p>
        </a>
        <a
          className="group bg-white dark:bg-card-dark rounded-2xl p-6 border border-gray-200 dark:border-white/5 shadow-lg hover:border-green-500/50 transition-all duration-300 flex flex-col items-center text-center"
          href="https://wa.me/+8801621829947"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors mb-4">
            <span className="material-icons text-2xl">chat</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            WhatsApp
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Chat on WhatsApp
          </p>
        </a>
      </div>
    </section>
  );
};

export default Contact;
