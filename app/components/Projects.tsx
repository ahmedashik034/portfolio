import React from 'react';

const Projects = () => {
  const projects = [
    { title: "NGO Website", desc: "A full-featured nonprofit platform with donation management and admin workflow.", tags: ["React", "Node.js", "MongoDB"], icon: "🌿" },
    { title: "Ride Sharing App", desc: "A ride booking experience with rider/driver roles and real-time flow.", tags: ["React", "Express", "Socket.io"], icon: "🚗" },
    { title: "Medical Tourism", desc: "A service platform connecting patients with hospitals and doctors.", tags: ["PHP", "Laravel", "JavaScript"], icon: "🏥" },
    { title: "Rosewood Fashion", desc: "An e-commerce project with product browsing, cart, and stripe checkout.", tags: ["React", "MongoDB", "Stripe"], icon: "🛍️" },
  ];

  return (
    <section id="projects" className="w-full max-w-7xl mx-auto px-4 py-20 scroll-mt-24">
      <div className="mb-10">
        <p className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">Portfolio</p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Projects I’ve built</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="bg-white rounded-[35px] border border-slate-100 p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl mb-6">{p.icon}</div>
            <h3 className="text-xl font-bold mb-3">{p.title}</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">{p.desc}</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {p.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-blue-50/50 text-[#2563eb] text-[11px] font-bold rounded-full border border-blue-50">{tag}</span>
              ))}
            </div>
            <button className="px-6 py-2 border border-slate-200 rounded-full text-xs font-bold hover:bg-slate-50 transition">GitHub</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;