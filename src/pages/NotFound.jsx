import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left: Illustration */}
        <div className="flex items-center justify-center">
          <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 w-full shadow-2xl transform hover:scale-[1.02] transition">
            <svg
              viewBox="0 0 120 120"
              className="w-full h-56 md:h-64"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Lost map illustration"
            >
              <g fill="none" fillRule="evenodd">
                <circle cx="60" cy="60" r="56" opacity="0.12" fill="#fff" />
                <path d="M30 90 L45 30 L90 45 L75 105 Z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" fill="rgba(255,255,255,0.06)"/>
                <circle cx="62" cy="52" r="6" fill="#fff" className="animate-pulse"/>
                <path d="M60 40 L60 30" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
              </g>
            </svg>
          </div>
        </div>

        {/* Right: Content */}
        <div className="text-center md:text-left">
          <h1 className="text-6xl font-extrabold tracking-tight mb-4">404</h1>
          <h2 className="text-2xl font-semibold mb-3">Page not found</h2>
         

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center md:justify-start">
            <Link
              to="/"
              className="inline-block px-5 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium shadow-md transition"
            >
              Go back home
            </Link>

           
          </div>

          <p className="text-xs text-gray-500 mt-6">
            If you typed the URL manually, check for spelling mistakes.
          </p>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
