import Image from "next/image";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const HomePage = () => {
  return (
    <>
      <NavBar />

      {/* Hero Section with Gradient Background */}
      <section className="relative px-4 py-16 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-green-400 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-emerald-300 rounded-full animate-bounce delay-100"></div>
          <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-teal-400 rounded-full animate-ping delay-200"></div>
        </div>

        {/* Header Section */}
        <div className="relative text-center space-y-6 max-w-4xl mx-auto">
          <div className="animate-bounce">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-emerald-700 to-teal-600 bg-clip-text text-transparent drop-shadow-sm">
              KERICHO COUNTY
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 animate-pulse">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto animate-pulse">
            Discover our ongoing development initiatives transforming communities across Kericho County
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto mt-16">
          
          {/* Enhanced Project Card 1 */}
          <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100">
            <div className="relative overflow-hidden">
              <Image
                src="/images/hospital.jpeg"
                alt="Hospital construction"
                width={448}
                height={300}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                Healthcare
              </div>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-green-600 transition-colors duration-300">
                Hospital Construction
              </h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-green-600">Budget: 20 million</span>
              </div>
              <div className="pt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full w-3/4 transition-all duration-1000"></div>
                </div>
                <span className="text-xs text-gray-500 mt-1 block">75% Complete</span>
              </div>
            </div>
          </div>

          {/* Enhanced Project Card 2 */}
          <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100">
            <div className="relative overflow-hidden">
              <Image
                src="/images/road.jpeg"
                alt="Road rehabilitation"
                width={448}
                height={300}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                Infrastructure
              </div>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                Road Rehabilitation
              </h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-blue-600">Budget: 10 million per KM</span>
              </div>
              <div className="pt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full w-1/2 transition-all duration-1000"></div>
                </div>
                <span className="text-xs text-gray-500 mt-1 block">50% Complete</span>
              </div>
            </div>
          </div>

          {/* Enhanced Project Card 3 */}
          <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100">
            <div className="relative overflow-hidden">
              <Image
                src="/images/school.jpeg"
                alt="School construction"
                width={448}
                height={300}
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-4 right-4 bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                Education
              </div>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                School Construction
              </h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-purple-600">Budget: 5 million</span>
              </div>
              <div className="pt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full w-5/6 transition-all duration-1000"></div>
                </div>
                <span className="text-xs text-gray-500 mt-1 block">85% Complete</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Forums with Modern Design */}
      <section className="relative px-4 py-16 bg-gradient-to-r from-slate-50 to-gray-100 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
              Upcoming Forums
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Forum Card 1 */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-green-200 transform hover:-translate-y-1">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl">📢</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors duration-300">
                    Public Forum on Education Initiatives
                  </h2>
                  <p className="text-gray-600 mb-4">Join us for community discussions on educational development projects</p>
                  <div className="flex items-center text-sm text-green-600 font-medium">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                    Upcoming Event
                  </div>
                </div>
              </div>
            </div>

            {/* Forum Card 2 */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl">💰</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    Budget Allocation Meeting
                  </h2>
                  <p className="text-gray-600 mb-4">Community input session for next fiscal year budget planning</p>
                  <div className="flex items-center text-sm text-blue-600 font-medium">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
                    Upcoming Event
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alerts Section with Enhanced Design */}
      <section className="relative px-4 py-16 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-1/4 w-2 h-2 bg-red-400 rounded-full animate-ping"></div>
          <div className="absolute top-32 right-1/3 w-1 h-1 bg-yellow-400 rounded-full animate-ping delay-100"></div>
          <div className="absolute bottom-20 left-1/2 w-1.5 h-1.5 bg-green-400 rounded-full animate-ping delay-200"></div>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-400 to-orange-500 bg-clip-text text-transparent mb-4">
              System Alerts
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Alert Card 1 */}
            <div className="group bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span className="inline-block px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full mr-2">NEW</span>
                    <span className="text-sm text-green-600 font-medium">Budget Update</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    New Budget Allocated
                  </h2>
                  <p className="text-gray-600">Additional funding has been approved for county development projects</p>
                </div>
              </div>
            </div>

            {/* Alert Card 2 */}
            <div className="group bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-xl">🔔</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span className="inline-block px-3 py-1 bg-amber-500 text-white text-xs font-bold rounded-full mr-2">REMINDER</span>
                    <span className="text-sm text-amber-600 font-medium">Forum Notice</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    Budget Allocation Meeting
                  </h2>
                  <p className="text-gray-600">Don't forget to attend the upcoming budget allocation meeting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HomePage;