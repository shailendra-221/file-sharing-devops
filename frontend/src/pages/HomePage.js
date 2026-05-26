import React from "react";
import { Link } from "react-router-dom";

const features = [
  { icon:"⬆️", title:"Upload Files",        desc:"Drag & drop any file up to 100 MB into MinIO object storage." },
  { icon:"🔗", title:"Shareable Links",     desc:"Auto-generate a unique public link right after upload." },
  { icon:"📋", title:"File History",        desc:"Search, view metadata, download or delete any uploaded file." },
  { icon:"⚡", title:"Redis Caching",       desc:"Download endpoints cached in Redis — cache-aside pattern." },
  { icon:"🐳", title:"Fully Containerised", desc:"One command starts all 7 services: docker compose up --build" },
  { icon:"🔄", title:"CI/CD Pipeline",      desc:"Jenkins automates build, image creation and deployment." },
];

const stack = [
  ["Frontend","React 18 + Tailwind CSS"],["Backend","Spring Boot 3 / Java 17"],
  ["Database","MySQL 8"],["Storage","MinIO (S3-compat.)"],
  ["Cache","Redis 7"],["Proxy","Nginx"],["CI/CD","Jenkins"],["Containers","Docker Compose"],
];

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-20">

      
      <section className="text-center space-y-6">
        
        <h1 className="text-4xl sm:text-6xl font-bold text-white leading-tight">
          Share Files,<br/><span className="text-brand-400">Instantly & Securely</span>
        </h1>
        
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/upload" className="btn-primary py-3 px-8 text-base">⬆️ Upload a File</Link>
          <Link to="/files"  className="btn-ghost  py-3 px-8 text-base">📋 View My Files</Link>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-10">Platform Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title} className="card hover:border-brand-500/40 transition-all">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-gray-100 mb-1">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-10">Technology Stack</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stack.map(([label,value]) => (
            <div key={label} className="bg-dark-800 border border-dark-600 rounded-xl p-4 text-center hover:border-brand-500/40 transition-all">
              <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">{label}</p>
              <p className="text-gray-200 font-medium text-sm">{value}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
