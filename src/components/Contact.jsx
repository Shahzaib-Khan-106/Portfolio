function Contact() {
  return (
    <section id="contact" className="py-20 text-center bg-gray-100">
      <h3 className="text-3xl font-semibold mb-6">Contact</h3>

      {/* Email */}
      <p className="text-gray-700 mb-4">Email: theshahzai27@gmail.com</p>
      <a
        href="mailto:theshahzai27@gmail.com"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 inline-block mb-6"
      >
        Send me an Email
      </a>

      {/* WhatsApp */}
      <p className="text-gray-700 mb-4">WhatsApp: +92 3249553895</p>
      <a
        href="https://wa.me/923249553895"
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 inline-block mb-6"
      >
        Message me on WhatsApp
      </a>

      {/* Request Form */}
      <div className="mt-10 max-w-md mx-auto bg-white p-6 rounded-lg shadow">
        <h4 className="text-xl font-bold mb-4">Request a Website</h4>
        <form
          action="mailto:theshahzai27@gmail.com"
          method="POST"
          encType="text/plain"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full mb-4 px-4 py-2 border rounded"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full mb-4 px-4 py-2 border rounded"
            required
          />
          <textarea
            name="message"
            placeholder="Describe your website request..."
            className="w-full mb-4 px-4 py-2 border rounded"
            rows="4"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
          >
            Submit Request
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
