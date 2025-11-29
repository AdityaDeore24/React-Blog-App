import React from "react";

function Header() {
  return (
    <div className="bg-gradient-to-r from-blue-50 via-white to-blue-50 shadow-md border-b border-blue-200 sticky top-0 z-50">
      <header className="max-w-7xl mx-auto flex items-center justify-center py-3 px-6">
        <h1 className="text-xl md:text-4xl font-serif font-bold text-blue-600 tracking-tight drop-shadow-[0_2px_6px_rgba(37,99,235,0.35)]">
          Aditya Blogs
        </h1>
      </header>
    </div>
  );
}

export default Header;
