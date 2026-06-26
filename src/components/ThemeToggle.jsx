import React, { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.theme === "dark" ||
        (!("theme" in localStorage) &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      );
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }, [isDark]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        className="w-12 h-12 rounded-full bg-white dark:bg-card-dark border border-gray-200 dark:border-white/10 shadow-lg flex items-center justify-center text-gray-800 dark:text-yellow-400 transition-transform active:scale-90 hover:shadow-xl"
        onClick={() => setIsDark(!isDark)}
      >
        {!isDark ? (
          <span className="material-icons">dark_mode</span>
        ) : (
          <span className="material-icons">light_mode</span>
        )}
      </button>
    </div>
  );
};

export default ThemeToggle;
