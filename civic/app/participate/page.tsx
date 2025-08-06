const ParticipatePage = () => {
  return (
    <>
      {/* Hero Section with Gradient Background */}
      <div className="relative px-4 py-16 bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-24 h-24 bg-green-400 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-emerald-300 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/3 w-12 h-12 bg-teal-400 rounded-full animate-ping"></div>
        </div>

        {/* Page Header */}
        <div className="relative text-center space-y-6 max-w-4xl mx-auto">
          <div className="animate-bounce">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-emerald-700 to-teal-600 bg-clip-text text-transparent drop-shadow-sm">
              County Priorities
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto animate-pulse">
            Vote on the priority projects for our county. Your input is highly valued and shapes our community's future.
          </p>
          <div className="inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-white/20">
            <span className="text-sm font-medium text-gray-600">🗳️ Make Your Voice Heard</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-16 max-w-6xl mx-auto space-y-16">

        {/* Voting Sections */}
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">Priority Voting</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose which areas need the most attention in our county development plans
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {/* Road Infrastructure Card */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100 hover:border-blue-200 overflow-hidden">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 space-y-6">
                {/* Icon Section */}
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl">🛣️</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">47%</div>
                    <div className="text-xs text-gray-500">Current votes</div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                    Road Infrastructure
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Improve road networks, bridges, and transportation systems across the county
                  </p>
                  
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-1000" style={{width: '47%'}}></div>
                    </div>
                  </div>
                </div>

                {/* Vote Button */}
                <button className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:from-blue-700 hover:to-cyan-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold">
                  Cast Your Vote
                </button>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-200 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
            </div>

            {/* Healthcare Access Card */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100 hover:border-green-200 overflow-hidden">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 space-y-6">
                {/* Icon Section */}
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl">🏥</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">62%</div>
                    <div className="text-xs text-gray-500">Current votes</div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-gray-800 group-hover:text-green-600 transition-colors duration-300">
                    Healthcare Access
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Expand medical facilities, equipment, and healthcare services for all residents
                  </p>
                  
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-1000" style={{width: '62%'}}></div>
                    </div>
                  </div>
                </div>

                {/* Vote Button */}
                <button className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold">
                  Cast Your Vote
                </button>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-200 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
            </div>

            {/* Education Quality Card */}
            <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-gray-100 hover:border-purple-200 overflow-hidden md:col-span-2 lg:col-span-1">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 space-y-6">
                {/* Icon Section */}
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <span className="text-3xl">🎓</span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-600">38%</div>
                    <div className="text-xs text-gray-500">Current votes</div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                    Education Quality
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Enhance schools, learning resources, and educational opportunities for students
                  </p>
                  
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000" style={{width: '38%'}}></div>
                    </div>
                  </div>
                </div>

                {/* Vote Button */}
                <button className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold">
                  Cast Your Vote
                </button>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-purple-200 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
            </div>

          </div>
        </div>

        {/* Enhanced Feedback Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-gray-800 to-slate-900 rounded-3xl transform rotate-1"></div>
          <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-200">
            
            {/* Header */}
            <div className="text-center space-y-4 mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
                <span className="text-4xl">💬</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Share Your Ideas
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Help us understand your priorities and suggestions for county development
              </p>
            </div>

            {/* Form */}
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Your Feedback</label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Share your thoughts, suggestions, or concerns about county priorities..."
                    rows={6}
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-sm"
                  />
                  <div className="absolute bottom-4 right-4 text-xs text-gray-400">
                    <span>💡 Your input matters</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>Submit Feedback</span>
                    <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                
                <button
                  type="button"
                  className="px-8 py-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 transition-all duration-300 font-semibold border border-gray-200 hover:border-gray-300"
                >
                  Save as Draft
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-indigo-600">1,247</div>
                  <div className="text-xs text-gray-500">Total Votes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">89</div>
                  <div className="text-xs text-gray-500">Feedback Received</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">12</div>
                  <div className="text-xs text-gray-500">Days Remaining</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default ParticipatePage;