import React from 'react';

const Skills = () => {
  const skillGroups = [
    { title: "Frontend", list: ["Next.js", "JavaScript (ES6+)", "HTML5 / CSS3", "Tailwind CSS", "Responsive UI Design"] },
    { title: "Backend", list: ["Node.js", "Nest", "REST APIs", "JWT Authentication", "Socket.io"] },
    { title: "Tools & Database", list: ["MongoDB / Mongoose", "MySQL / TypeORM", "Git & GitHub", "Postman", "VS Code", "Vercel / Render"] }
  ];

  return (
   <section id="skills" className="w-full max-w-7xl mx-auto px-4 py-20 scroll-mt-24">
      <div className="mb-10 text-center lg:text-left">
        <p className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">Technical Skills</p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What I work with</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillGroups.map((group, i) => (
          <div key={i} className="bg-white rounded-[30px] border border-slate-100 p-8 shadow-sm">
            <h3 className="text-lg font-bold mb-6 border-b border-slate-50 pb-4">{group.title}</h3>
            <ul className="space-y-4">
              {group.list.map(skill => (
                <li key={skill} className="text-slate-500 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span> {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;