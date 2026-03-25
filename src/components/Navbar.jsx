function Navbar() {
  return (
    <nav className="bg-black shadow-lg fixed top-0 w-full z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo / Name */}
        <h1 className="text-2xl font-extrabold text-white tracking-wide hover:text-yellow-400 transition-colors duration-300">
          Shahzaib
        </h1>

        {/* Links */}
        <div className="space-x-6">
          {["Home", "Projects", "Skills", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-300 font-semibold relative group tracking-wide hover:text-yellow-400 transition-colors duration-300"
            >
              {item}
              {/* Decorative underline effect */}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
