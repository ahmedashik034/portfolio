import React from "react";

const About = () => {
  const features = [
    "Breaking down complex algorithmic problems into simple, elegant logic that actually makes sense.",
    "Exploring mathematics with real-world coding to build solutions that are both efficient and practical.",
    "Turning late-night curiosity into working prototypes — ideas don’t stay ideas for long.",
    "Thriving in quiet, focused environments where deep work leads to meaningful results.",
   //"Constantly exploring — from backend architecture to data science — never sticking to just one lane."
  ];

  return (
    <section id="about" className="w-full max-w-7xl mx-auto px-4 py-20 scroll-mt-24">
      {/* Header Labels */}
      <div className="mb-10">
        <p className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase mb-2">
          About
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
          A simple, clear introduction
        </h2>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Card: Text Bio */}
        <div className="bg-white rounded-[40px] border border-slate-100 p-10 md:p-14 shadow-sm">
          <div className="space-y-6 text-slate-500 leading-relaxed text-lg">
            <p>
              A passionate problem solver with a love for mathematics and a deep
              interest in competitive programming. Whether it’s cracking
              algorithmic challenges or building backend systems, I enjoy
              turning complex problems into clean, efficient solutions. With
              experience in JavaScript, Node.js, Express.js, MySQL, and Go, I’m
              actively building my skills as a full-stack developer and backend
              engineer.
            </p>
            <p>
              I'm also deeply interested in data science and its real-world
              applications. I’ve published a research paper in this field and
              continue to explore the intersection of data, algorithms, and
              human insight. Beyond code, I find beauty in the quiet of the
              night — a true nyctophile at heart — and thrive in calm focus
              zones where ideas come alive. Let’s connect and collaborate on
              meaningful tech!
            </p>
          </div>
        </div>

        {/* Right Card: "Known For" */}
        <div className="bg-white rounded-[40px] border border-slate-100 p-10 md:p-14 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-8">Known For</h3>

          <div className="space-y-4">
            {features.map((text, index) => (
              <div
                key={index}
                className="bg-slate-50/50 border border-slate-50 p-6 rounded-2xl text-slate-600 text-[15px] leading-relaxed"
              >
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
