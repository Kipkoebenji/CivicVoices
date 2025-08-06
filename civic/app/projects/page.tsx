const ProjectsPage = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative px-4 py-16 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 overflow-hidden">
        {/* Floating background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-24 h-24 bg-green-400 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-emerald-300 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/3 w-12 h-12 bg-teal-400 rounded-full animate-ping"></div>
        </div>

        <div className="relative text-center space-y-6 max-w-4xl mx-auto">
          <div className="animate-bounce">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-emerald-700 to-teal-600 bg-clip-text text-transparent drop-shadow-sm">
              Featured Projects
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto animate-pulse">
            Explore the key development projects currently underway in our county.
          </p>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="px-4 py-16 max-w-6xl mx-auto space-y-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {/* Hospital Construction Card */}
          <div className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100 hover:border-red-200 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 space-y-4">
              <img src="/images/hospital.jpeg" alt="Hospital construction" className="w-full h-48 object-cover rounded-xl" />
              <h2 className="text-xl font-bold text-gray-800 group-hover:text-red-600 transition-colors duration-300">
                Hospital Construction
              </h2>
              <p className="text-sm text-gray-600">Building modern healthcare facilities for improved medical access.</p>
              <div className="text-red-600 font-semibold">💰 Budget: 20 million</div>
            </div>
          </div>

          {/* Road Rehabilitation Card */}
          <div className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100 hover:border-blue-200 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 space-y-4">
              <img src="/images/road.jpeg" alt="Road rehabilitation" className="w-full h-48 object-cover rounded-xl" />
              <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                Road Rehabilitation
              </h2>
              <p className="text-sm text-gray-600">Improving county road infrastructure for better transportation.</p>
              <div className="text-blue-600 font-semibold">💰 Budget: 10 million per KM</div>
            </div>
          </div>

          {/* School Construction Card */}
          <div className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100 hover:border-purple-200 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 space-y-4">
              <img src="/images/school.jpeg" alt="School construction" className="w-full h-48 object-cover rounded-xl" />
              <h2 className="text-xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                School Construction
              </h2>
              <p className="text-sm text-gray-600">Expanding access to quality education through modern learning facilities.</p>
              <div className="text-purple-600 font-semibold">💰 Budget: 5 million</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Have a Project Idea?</h2>
          <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-lg hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300">
            Submit Your Proposal
          </button>
        </div>
      </div>
    </>
  );
};

export default ProjectsPage;
