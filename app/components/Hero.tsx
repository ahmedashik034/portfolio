import React from "react";

const Hero = () => {
  const skills = [
    "Node.js",
    "Nest",
    "React",
    "MySQL",
    "Tailwind CSS",
    "REST APIs",
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Main Container */}
      <div className="bg-white rounded-[45px] shadow-sm border border-slate-100 p-6 md:p-16 flex flex-col lg:flex-row gap-12 items-center">
        {/* LEFT CONTENT */}
        <div className="flex-1 space-y-8 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-100 bg-blue-50/30 text-[#2563eb] text-sm font-semibold">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-slate-900 leading-tight">
              Ashik Ahmed
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0f4c81]">
              Full Stack Developer
            </h2>
          </div>

          <p className="text-slate-500 text-lg leading-relaxed max-w-xl">
            A passionate problem solver with a love for mathematics and a deep
            interest in competitive programming. Whether it’s cracking
            algorithmic challenges or building backend systems, I enjoy turning
            complex problems into clean, efficient solutions. With experience in
            JavaScript, Node.js, Express.js, MySQL, and Go, I’m actively
            building my skills as a full-stack developer and backend engineer.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-[#0f4c81] text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-all shadow-lg shadow-blue-900/10">
              View Projects
            </button>
            <button className="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-all">
              Contact Me
            </button>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium text-slate-600"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT SIDEBAR CARD */}
        <div className="w-full lg:w-[400px] bg-white border border-slate-100 rounded-[35px] p-8 md:p-10 shadow-2xl shadow-blue-100/50 order-1 lg:order-2">
          <div className="flex justify-between items-center mb-10">
            <span className="text-slate-400 font-medium text-sm">
              Profile Snapshot
            </span>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
              Available
            </span>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="relative w-44 h-44 mb-6">
              <div className="absolute inset-0 rounded-full border-[6px] border-[#2563eb]"></div>
              <div className="absolute inset-1.5 rounded-full overflow-hidden bg-slate-100">
                {/* Replace src with your image in public folder later */}
                <img
                  src="/profile.png"
                  alt="Ashik Ahmed"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-slate-800">Ashik Ahmed</h3>
            <p className="text-slate-500 text-sm mt-4 leading-relaxed px-2">
              Passionate about building job-ready full-stack products, solving
              real problems, and growing with a strong engineering team.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-10">
            <div className="p-4 border border-slate-50 rounded-2xl bg-slate-50/50">
              <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">
                Location
              </p>
              <p className="text-[11px] font-bold text-slate-700">
                Dhaka, Bangladesh
              </p>
            </div>
            <div className="p-4 border border-slate-50 rounded-2xl bg-slate-50/50">
              <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">
                Focus
              </p>
              <p className="text-[11px] font-bold text-slate-700">
                Frontend + Backend
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
