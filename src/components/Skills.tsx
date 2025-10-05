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
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-4 text-slate-900">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
