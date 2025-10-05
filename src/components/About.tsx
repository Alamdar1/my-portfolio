import { Code2, Rocket, Users } from "lucide-react";
import { motion } from "framer-motion";

export function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-white via-slate-50 to-blue-50 relative overflow-hidden"
    >
      <div className="absolute -top-40 right-0 w-96 h-96 bg-blue-300/20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="h-[2px] w-20 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto mb-8"></div>

        <p className="text-center font-medium text-slate-600 text-lg max-w-2xl mx-auto mb-16">
          Passionate about building impactful, scalable, and elegant web
          applications.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              I'm a{" "}
              <span className="text-blue-600 font-semibold">
                Full Stack Developer
              </span>{" "}
              with 4 years of experience delivering scalable, high-performance
              web applications across healthcare, B2B, and e-commerce domains.
              Skilled in{" "}
              <span className="text-slate-900 font-medium">
                React.js, Next.js, Node.js, Nest.js
              </span>{" "}
              and cloud platforms like{" "}
              <span className="text-slate-900 font-medium">AWS</span> &{" "}
              <span className="text-slate-900 font-medium">Azure</span>. I focus
              on creating clean, efficient, and business-driven solutions.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              I thrive in Agile environments, value collaboration, and take
              pride in writing maintainable, testable, and high-performing code
              that scales. My passion lies in transforming complex ideas into
              intuitive digital experiences.
            </p>

            <div className="mt-8">
              <a
                href="/Alamdar-ali-resume.pdf"
                download="Alamdar-ali-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all hover:scale-105"
              >
                📄 Download Resume
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 md:grid-cols-1 gap-6"
          >
            {[
              {
                Icon: Code2,
                title: "Clean Code",
                desc: "Writing maintainable, scalable, and well-tested code following best practices and design patterns.",
                color: "from-blue-500 to-blue-400",
              },
              {
                Icon: Rocket,
                title: "Performance Focused",
                desc: "Optimizing apps for speed and efficiency — reducing load times by up to 35% with smart architecture.",
                color: "from-purple-500 to-indigo-400",
              },
              {
                Icon: Users,
                title: "Team Player",
                desc: "Collaborating effectively with designers, PMs, and QA to deliver high-quality solutions on time.",
                color: "from-emerald-500 to-teal-400",
              },
            ].map(({ Icon, title, desc, color }, index) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl border border-slate-200 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${color}`}
                ></div>

                <Icon className="text-blue-600 mb-4" size={32} />
                <h3 className="text-xl font-semibold mb-2 text-slate-900">
                  {title}
                </h3>
                <p className="text-slate-600">{desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
