import ProjectCard from "./ProjectCard"

function Projects() {
  const projects = [
    {
      title: "E‑Commerce Store",
      description: "A full‑stack ecommerce store with product listings, cart, and checkout functionality.",
      link: "https://github.com/Shahzaib-Khan-106/CodeAlpha_Tasks/tree/main/CodeAlpha_EcommerceStore"
    },
    {
      title: "Social Media Platform",
      description: "A social media app with user profiles, posts, and interactions.",
      link: "https://github.com/Shahzaib-Khan-106/CodeAlpha_Tasks/tree/main/CodeAlpha_SocialMediaPlatform"
    },
    {
      title: "Chai Culture Landing Page",
      description: "A modern landing page for a chai culture brand, built with responsive design.",
      link: "https://github.com/Shahzaib-Khan-106/chai-culture-landing"
    },
    {
      title: "Ludo Game (HTML & CSS)",
      description: "A frontend project recreating the classic Ludo board game using HTML and CSS.",
      link: "https://github.com/Shahzaib-Khan-106/HTML-AND-CSS-projects/blob/main/Ludo.html"
    },
    {
      title: "Fitness Club Website",
      description: "A fitness club site with frontend and backend integration for schedules and memberships.",
      link: "https://github.com/Shahzaib-Khan-106/Shahzaib-s-Fitness-Club"
    }
  ]

  return (
    <section id="projects" className="py-20 bg-white text-center">
      <h3 className="text-3xl font-semibold mb-6">Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            link={project.link}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects
