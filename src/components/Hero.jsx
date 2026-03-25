function Hero() {
  return (
    <section id="home" className="flex flex-col items-center justify-center text-center py-20">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">Hi, I’m Shahzaib</h2>
      <p className="text-lg text-gray-600 mb-6">
        Frontend & Backend Developer | Building polished, modern web apps
      </p>
      <a
        href="#projects"
        className="px-6 py-3 bg-sky-500 text-white rounded-lg shadow hover:bg-sky-500 transition-colors duration-300"
      >
        View My Work
      </a>
    </section>
  )
}

export default Hero
