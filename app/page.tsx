import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* STICKY NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#f8fafc]/80 backdrop-blur-md border-b border-slate-100">
        <div className="w-full max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="font-bold text-xl text-slate-800 leading-none">Ashik Ahmed</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Software Engineer</p>
          </div>
          
          <nav className="hidden md:flex gap-8 text-sm font-semibold text-slate-500">
            <a href="#about" className="hover:text-[#2563eb] transition-colors">About</a>
            <a href="#projects" className="hover:text-[#2563eb] transition-colors">Projects</a>
            <a href="#skills" className="hover:text-[#2563eb] transition-colors">Skills</a>
            <a href="#contact" className="hover:text-[#2563eb] transition-colors">Contact</a>
          </nav>

          <a href="#contact" className="border border-slate-200 px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-900 hover:text-white transition-all shadow-sm">
            Hire Me
          </a>
        </div>
      </header>

      {/* SECTIONS (Added padding-top to the main container so content doesn't hide under navbar) */}
      <main className="pt-24">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      
      <footer className="text-center py-10 text-slate-400 text-xs">
        © {new Date().getFullYear()} Ashik Ahmed.
      </footer>
    </div>
  );
}