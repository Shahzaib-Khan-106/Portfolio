function ProjectCard({ title, description, link }) {
  return (
    <div className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-lg">
      <h4 className="text-xl font-bold mb-2">{title}</h4>
      <p className="text-gray-600 mb-3">{description}</p>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline"
      >
        View Project
      </a>
    </div>
  )
}

export default ProjectCard
