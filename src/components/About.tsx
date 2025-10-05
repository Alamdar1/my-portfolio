import { Code2, Rocket, Users } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 ">
          <div>
            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              Full Stack Developer with 4 years of experience delivering
              scalable, high-performance web applications across healthcare,
              B2B, and e-commerce domains.
            </p>
            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              Skilled in React.js, Next.js, Node.js, Nest.js, Python, and cloud
              platforms (AWS & Azure). Proven track record in improving
              performance, optimizing load times, and building business-driven
              solutions.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Strong collaborator in Agile teams with a passion for
              problem-solving and innovation.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
              <Code2 className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Clean Code
              </h3>
              <p className="text-slate-600">
                Writing maintainable, scalable, and well-tested code following
                best practices and design patterns.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
              <Rocket className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Performance Focused
              </h3>
              <p className="text-slate-600">
                Optimizing applications for speed and efficiency, reducing load
                times by up to 35% through smart caching and architecture.
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
              <Users className="text-blue-600 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Team Player
              </h3>
              <p className="text-slate-600">
                Collaborating effectively with cross-functional teams including
                designers, PMs, and QA to deliver high-quality solutions on
                time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
