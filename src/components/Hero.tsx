import { Github, Linkedin, Mail, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f15_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f15_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Alamdar Ali
          </h1>
          <p className="text-2xl md:text-3xl text-slate-300 mb-4">
            Full Stack Engineer
          </p>
          <p className="text-xl text-slate-400 mb-8">
            Building scalable web applications with modern technologies
          </p>

          <div className="flex flex-wrap justify-center items-center gap-6 mb-12 text-slate-300">
            <div className="flex items-center gap-2">
              <MapPin size={20} />
              <span>Bronx, NY</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={20} />
              <a
                href="mailto:alamdarali.900@gmail.com"
                className="hover:text-blue-400 transition-colors"
              >
                alamdarali.900@gmail.com
              </a>
            </div>
          </div>

          <div className="flex justify-center gap-6 mb-12">
            <a
              href="https://linkedin.com/in/alamdar-ali"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="https://github.com/alamdar-ali"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110"
            >
              <Github size={24} />
            </a>
            <a
              href="mailto:alamdarali.900@gmail.com"
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110"
            >
              <Mail size={24} />
            </a>
          </div>

          <div className="flex justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all hover:scale-105 shadow-lg"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-semibold transition-all hover:scale-105 border border-white/20"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
