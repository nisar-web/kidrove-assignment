function Hero() {
  return (
    <section className="pt-24 min-h-screen flex items-center bg-gradient-to-br from-indigo-50 via-white to-orange-50">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>

          <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
            Summer 2026 Workshop
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight text-slate-800">
            AI & Robotics
            <span className="text-indigo-600"> Summer Workshop</span>
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed">
            Discover Artificial Intelligence and Robotics through
            interactive projects, live sessions, and fun learning experiences.
          </p>

          <div className="mt-8 flex gap-4">

            <a
              href="#register"
              className="bg-indigo-600 text-white px-8 py-4 rounded-full font-medium hover:bg-indigo-700"
            >
              Enroll Now
            </a>

            <a
              href="#details"
              className="border border-indigo-600 text-indigo-600 px-8 py-4 rounded-full font-medium"
            >
              Learn More
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            alt="robot"
            className="w-[350px] md:w-[450px]"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;