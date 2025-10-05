import { Briefcase, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function Experience() {
  const experiences = [
    {
      company: "Tekrowe LLC",
      role: "Full Stack Engineer",
      location: "USA (Remote)",
      period: "Apr 2022 - Feb 2025",
      achievements: [
        "Developed a web-based healthcare platform using React, TypeScript, and RESTful APIs for remote patient monitoring",
        "Optimized API performance by implementing React Query for caching and data fetching, reducing load times by 35%",
        "Implemented unit/integration tests, improving release stability by 25%",
        "Developed interactive dashboards for Ilara Healthcare using React + Chart.js for real-time patient metrics tracking",
        'Built backend for "On Your Clicks" app using Python (Django) + GPT, automating generation of 5,000+ unique names',
        "Designed and developed a restaurant and menu management system using Nest.js and PostgreSQL",
        "Built and maintained marketing websites with Next.js and Contentful CMS",
        "Delivered a hotel management portal with Koa.js, MongoDB and Arango DB, leveraging Redis caching to cut query times by 50%",
        "Delivered an SEO-optimized web app with Next.js and Tailwind CSS, boosting organic search traffic by 30%",
        "Automated deployments by designing CI/CD pipelines with GitHub Actions",
      ],
    },
    {
      company: "The Right Software",
      role: "Junior Full Stack Developer",
      location: "Islamabad, Pakistan",
      period: "Feb 2019 - Jan 2020",
      achievements: [
        "Developed and maintained e-commerce platforms using Django (backend) and React (frontend)",
        "Designed and integrated secure REST APIs for authentication, product management, and order processing",
        "Implemented responsive UIs with React + Material UI, improving cross-device usability",
        "Collaborated with senior developers on debugging, feature enhancements, and performance optimizations",
      ],
    },
  ];

  return (
    <section id="experience" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">
          Work Experience
        </h2>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full border-l-2 border-blue-400"></div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 + index * 0.2 }}
                className={`relative md:max-w-xl ${
                  index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                }`}
              >
                <div className="absolute -left-1.5 md:left-auto md:right-0 top-4 w-3 h-3 bg-blue-500 rounded-full shadow-lg"></div>

                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg border border-gray-200">
                  <div className="flex flex-col md:flex-row md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-1">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-blue-600 font-semibold mb-1">
                        <Briefcase size={18} />
                        <span>{exp.company}</span>
                      </div>
                      <p className="text-slate-600 text-sm">{exp.location}</p>
                    </div>

                    <div className="flex items-center gap-2 text-slate-600 mt-2 md:mt-0 text-sm">
                      <Calendar size={18} />
                      <span className="font-medium">{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-slate-700 list-disc list-inside text-sm">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
