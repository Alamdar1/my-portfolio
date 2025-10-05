import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f15_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f15_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500 bg-clip-text text-transparent"
        >
          Alamdar Ali
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl md:text-3xl text-slate-200 mb-3 font-medium"
        >
          Full Stack Engineer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-lg md:text-xl text-slate-400 mb-8"
        >
          Crafting high-performance, scalable web applications with modern tech.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="flex flex-wrap justify-center items-center gap-6 mb-12 text-slate-300"
        >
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="flex justify-center gap-6 mb-12"
        >
          {[
            {
              href: "https://linkedin.com/in/alamdar-ali",
              icon: Linkedin,
            },
            {
              href: "https://github.com/alamdar-ali",
              icon: Github,
            },
            {
              href: "mailto:alamdarali.900@gmail.com",
              icon: Mail,
            },
          ].map(({ href, icon: Icon }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full transition-all hover:scale-110 hover:shadow-lg"
            >
              <Icon size={24} />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6 }}
          className="flex justify-center gap-4"
        >
          <a
            href="#contact"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all hover:scale-105 shadow-lg backdrop-blur-sm"
          >
            Get In Touch
          </a>
          <a
            href="#projects"
            className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg font-semibold transition-all hover:scale-105 backdrop-blur-sm"
          >
            View Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
}
