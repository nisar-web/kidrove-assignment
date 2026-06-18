function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-indigo-600">
          Kidrove
        </h1>

        <div className="hidden md:flex items-center gap-8 text-gray-700">
          <a href="#details" className="hover:text-indigo-600">
            Details
          </a>

          <a href="#outcomes" className="hover:text-indigo-600">
            Outcomes
          </a>

          <a href="#faq" className="hover:text-indigo-600">
            FAQ
          </a>

          <a
            href="#register"
            className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700"
          >
            Enroll Now
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;