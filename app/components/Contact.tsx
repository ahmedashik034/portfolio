import React from 'react';

const Contact = () => {
  const links = [
    { label: "Email", val: "ahmedashik034@gmail.com" },
    { label: "GitHub", val: "https://github.com/ahmedashik034" },
    { label: "LinkedIn", val: "https://www.linkedin.com/in/ahmed-ashik/" },
    { label: "Location", val: "Dhaka, Bangladesh" }
  ];

  return (
  <section id="contact" className="w-full max-w-7xl mx-auto px-4 py-20 scroll-mt-24">
      <div className="bg-white rounded-[45px] border border-slate-100 p-8 md:p-16 flex flex-col lg:flex-row gap-12 shadow-sm">
        <div className="flex-1 space-y-6">
          <p className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">Contact</p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">Let’s build something meaningful</h2>
          <p className="text-slate-500 max-w-md">If you’re hiring for a junior frontend or full stack role, I’d love to connect.</p>
        </div>
        <div className="flex-1 space-y-3">
          {links.map((link, i) => (
            <div key={i} className="p-5 bg-slate-50/50 rounded-2xl border border-slate-50 flex justify-between items-center group hover:bg-blue-50 transition-all">
              <span className="text-xs font-bold text-slate-400 uppercase">{link.label}</span>
              <span className="text-sm font-semibold text-slate-700 truncate ml-4">{link.val}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;