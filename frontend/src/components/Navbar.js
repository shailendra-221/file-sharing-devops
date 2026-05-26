import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const lc = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive ? "bg-brand-500 text-white" : "text-gray-400 hover:text-white hover:bg-dark-700"}`;

  const links = [
    { to:"/",       label:"Home"     },
    { to:"/upload", label:"Upload"   },
    { to:"/files",  label:"My Files" },
  ];

  return (
    <nav className="bg-dark-800 border-b border-dark-600 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white hover:text-brand-400 transition-colors">
          <span className="text-2xl">📁</span> FileShare
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => <NavLink key={l.to} to={l.to} end={l.to==="/"} className={lc}>{l.label}</NavLink>)}
          <Link to="/upload" className="ml-3 btn-primary text-sm py-2">+ Upload</Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-gray-400 hover:text-white p-2" onClick={()=>setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 space-y-1 animate-fade-in">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to==="/"} className={lc}
              onClick={()=>setOpen(false)} style={{display:"block",marginBottom:4}}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
