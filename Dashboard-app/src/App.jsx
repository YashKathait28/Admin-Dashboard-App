import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [sideBarOpen, setSideBarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const navItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Projects", icon: "📁" },
    { name: "Calendar", icon: "📅" },
    { name: "Documents", icon: "📄" },
    { name: "Reports", icon: "📈" },
  ];

  return (
    <div className={`${darkMode ? "dark" : ""}`}>
      <div className="flex h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
        {/* Sidebar */}
        <div
          className={`fixed z-20 inset-y-0 left-0 w-64 transform ${
            sideBarOpen ? "translate-x-0" : "-translate-x-64"
          } transition-transform duration-300 ease-in-out bg-white dark:bg-gray-800 shadow-lg`}
        >
          <div className="p-4 flex justify-between items-center border-b dark:border-gray-700">
            <div className="text-xl font-bold text-gray-800 dark:text-gray-100">
              Logo
            </div>
            {/* Close button */}
            <button
              className="text-gray-600 dark:text-gray-300 text-xl"
              onClick={() => setSideBarOpen(false)}
            >
              ✕
            </button>
          </div>

          <nav className="p-4 space-y-2">
            {navItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-gray-800 dark:text-gray-200">
                  {item.name}
                </span>
              </div>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div
          className={`flex-1 flex flex-col transition-all duration-300 ${
            sideBarOpen ? "ml-64" : ""
          }`}
        >
          {/* Top bar */}
          <header className="flex justify-between items-center bg-white dark:bg-gray-800 shadow p-4">
            {/* Open sidebar button */}
            {!sideBarOpen && (
              <button className="text-2xl" onClick={() => setSideBarOpen(true)}>
                ☰
              </button>
            )}
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              Dashboard
            </h1>
            <div className="flex items-center gap-4">
              {/* Dark mode toggle */}
              {darkMode ? (
                <button
                  className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
                  onClick={() => setDarkMode(false)}
                >
                  ☀️
                </button>
              ) : (
                <button
                  className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
                  onClick={() => setDarkMode(true)}
                >
                  🌙
                </button>
              )}
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
            </div>
          </header>

          {/* Content grid */}
          <main className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow"
              >
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                  Card {i}
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                  Autem iste illo voluptates, architecto, perferendis et fuga.
                </p>
              </div>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
