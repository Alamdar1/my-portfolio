import { motion } from "framer-motion";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Material UI",
        "Redux",
        "React Query",
      ],
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "Nest.js",
        "Express.js",
        "Django",
        "Python",
        "REST APIs",
        "GraphQL",
      ],
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Arango DB"],
    },
    {
      title: "Cloud & DevOps",
      skills: [
        "AWS EC2",
        "AWS S3",
        "Azure",
        "Docker",
        "GitHub Actions",
        "CI/CD",
      ],
    },
    {
      title: "Testing",
      skills: ["Vitest", "Jest", "Selenium", "Pytest", "Postman"],
    },
    {
      title: "Tools",
      skills: ["Git", "Jira", "Contentful", "Strapi", "Swagger"],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 + index * 0.2 }}
              className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-lg hover:scale-105 transform transition-all"
            >
              <h3 className="text-2xl font-semibold mb-4 text-slate-900 border-b pb-2 border-blue-200">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
