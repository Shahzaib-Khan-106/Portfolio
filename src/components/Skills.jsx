function Skills() {
  const skills = [
    // Frontend
    "HTML5", "CSS3", "JavaScript (ES6+)", "React", "Vite", "Tailwind CSS", "Bootstrap",
    "Responsive Design", "UI/UX Principles",

    // Backend
    "Node.js", "Express.js", "REST APIs", "MongoDB", "SQL", "Authentication (JWT, OAuth)",

    // Tools & Workflow
    "Git", "GitHub", "VS Code", "NPM",  "ThunderClient",


  ]

  return (
    <section id="skills" className="py-20 bg-gray-200 text-center">
      <h3 className="text-3xl font-semibold mb-6">Skills</h3>
      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
        {skills.map(skill => (
          <span
            key={skill}
            className="px-4 py-2 bg-white rounded shadow text-gray-700 font-medium hover:bg-blue-50"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}

export default Skills
