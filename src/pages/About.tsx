const About = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-purple-400 uppercase tracking-widest mb-3">
            About NestMatch
          </p>

          <h1 className="text-5xl font-bold">
            Smarter Room & Roommate Discovery
          </h1>

          <p className="text-gray-400 max-w-3xl mx-auto mt-6 text-lg">
            NestMatch helps students and professionals find suitable rooms and
            compatible roommates based on budget, lifestyle and living
            preferences.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#151515] p-8 rounded-3xl border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">🎯 Our Mission</h2>

            <p className="text-gray-400">
              To simplify room hunting and help people find roommates that match
              their lifestyle.
            </p>
          </div>

          <div className="bg-[#151515] p-8 rounded-3xl border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">🏠 What We Offer</h2>

            <p className="text-gray-400">
              Room listings, roommate matching, budget planning and lifestyle
              compatibility.
            </p>
          </div>

          <div className="bg-[#151515] p-8 rounded-3xl border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">🚀 Future Vision</h2>

            <p className="text-gray-400">
              AI-powered roommate recommendations and verified room listings
              across India.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-[#151515] p-10 rounded-3xl border border-gray-800">
          <h2 className="text-3xl font-bold mb-8">Technologies Used</h2>

          <div className="flex flex-wrap gap-4">
            <span className="bg-[#222] px-5 py-3 rounded-full">React</span>

            <span className="bg-[#222] px-5 py-3 rounded-full">TypeScript</span>

            <span className="bg-[#222] px-5 py-3 rounded-full">
              Tailwind CSS
            </span>

            <span className="bg-[#222] px-5 py-3 rounded-full">
              React Router
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
