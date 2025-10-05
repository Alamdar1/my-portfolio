import { ExternalLink, Database, Cloud } from "lucide-react";
export function Projects() {
  const projects = [
    {
      title: "Ilara Healthcare Platform",
      description: [
        "Web-based healthcare platform for remote patient monitoring with secure patient access and virtual consultations.",
        "Built interactive dashboards for tracking patient metrics, appointments, and reports in real-time.",
        "Optimized API performance using React Query, reducing load times and improving user experience.",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "PostgreSQL",
        "Chart.js",
      ],
      icon: Database,
      link: "https://www.ilarahealth.com/providers",
    },
    {
      title: "Foodies First Restaurant Management System",
      description: [
        "Designed and developed a restaurant and menu management system with real-time synchronization to Uber Eats and Just Eat.",
        "Built scalable architecture and efficient data management for restaurant operations.",
      ],
      technologies: [
        "Nest.js",
        "PostgreSQL",
        "REST APIs",
        "Third-party Integration",
      ],
      icon: Database,
      link: "https://www.foodies-first.com/",
    },
    {
      title: "Zeis Group – Marketing & Content Websites",
      description: [
        "Developed and maintained dynamic marketing and content-driven websites using Next.js and Contentful CMS.",
        "Integrated Google Analytics to track user behavior and optimize website performance.",
        "Implemented responsive designs and reusable components for consistent UX across pages.",
      ],
      technologies: [
        "Next.js",
        "Contentful CMS",
        "JavaScript",
        "Google Analytics",
      ],
      icon: Database,
      link: "https://www.coverageinfo.net/abe/add/4771",
    },
    {
      title: "Technogenious – Gaming Accessories E-Commerce",
      description: [
        "E-commerce platform for gaming accessories with responsive UI and API caching.",
        "Built frontend using React and implemented React Query for efficient data fetching.",
        "Designed reusable components and interactive product listings for better UX.",
      ],
      technologies: ["React", "React Query", "JavaScript", "CSS3", "REST APIs"],
      icon: Database,
      link: "https://technogeniousja.com/",
    },
    {
      title: "Insider777 – Hotel Management Portal",
      description: [
        "Created a hotel management portal using Koa.js and ArangoDB.",
        "Utilized Redis for server-side caching to improve performance.",
        "Implemented Squirrelly.js for dynamic frontend templating.",
      ],
      technologies: [
        "Koa.js",
        "ArangoDB",
        "Redis",
        "Squirrelly.js",
        "JavaScript",
      ],
      icon: Database,
      link: "https://www.resortsclub.com/",
    },
    {
      title: "Modern Data Warehouse on Azure Synapse",
      description: [
        "Built an end-to-end data warehouse using Bronze-Silver-Gold medallion architecture.",
        "Ingested raw CSV data via ADF into Azure Data Lake.",
        "Cleaned and transformed data using Databricks.",
        "Created Gold layer tables for Power BI dashboards to enable analytics and reporting.",
      ],
      technologies: [
        "Azure Synapse",
        "ADF",
        "ADLS Gen2",
        "Databricks",
        "Parquet",
        "CETAS",
        "External Tables",
      ],
      icon: Cloud,
    },
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-lg border border-slate-200 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <Icon className="text-blue-600" size={32} />
                  {project?.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer"
                    >
                      <ExternalLink className="text-slate-400" size={20} />
                    </a>
                  )}
                </div>

                <h3 className="text-2xl font-bold mb-4 text-slate-900">
                  {project.title}
                </h3>

                <ul className="list-disc list-inside min-h-fit">
                  {project?.description?.map((point, index) => (
                    <li key={index} className="mb-1 ml-2">
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
