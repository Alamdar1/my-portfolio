import { Briefcase, Calendar } from "lucide-react";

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
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">
          Work Experience
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-50 p-8 rounded-lg border border-slate-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-blue-600 font-semibold mb-2">
                    <Briefcase size={20} />
                    <span>{exp.company}</span>
                  </div>
                  <p className="text-slate-600">{exp.location}</p>
                </div>
                <div className="flex items-center gap-2 text-slate-600 mt-4 md:mt-0">
                  <Calendar size={20} />
                  <span className="font-medium">{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-3">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex gap-3 text-slate-700">
                    <span className="text-blue-600 mt-1.5 flex-shrink-0">
                      •
                    </span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
