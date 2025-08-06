export default function ProfilePage() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative px-4 py-16 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 overflow-hidden">
        {/* Floating Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-16 left-10 w-24 h-24 bg-purple-300 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-24 w-16 h-16 bg-pink-300 rounded-full animate-bounce"></div>
          <div className="absolute bottom-16 left-1/4 w-12 h-12 bg-indigo-300 rounded-full animate-ping"></div>
        </div>

        {/* Header Info */}
        <div className="relative text-center space-y-6 max-w-3xl mx-auto">
          <img
            src="/profile-pic.jpg"
            alt="Citizen"
            className="w-32 h-32 rounded-full object-cover shadow-lg mx-auto hover:scale-105 transition-transform"
          />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-sm">
            John Kiprotich
          </h1>
          <h2 className="text-lg text-gray-600">Citizen ID: 20455892</h2>
          <p className="text-md text-gray-700 max-w-xl mx-auto">
            Engaged resident of Kericho County participating in county development decisions.
          </p>
        </div>
      </div>

      {/* Profile Details Section */}
      <div className="px-4 py-16 max-w-6xl mx-auto space-y-16">

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:border-indigo-200 transition">
            <h3 className="font-semibold text-gray-800 mb-2">Location</h3>
            <p className="text-gray-600">Kericho County, Kenya</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:border-indigo-200 transition">
            <h3 className="font-semibold text-gray-800 mb-2">Phone</h3>
            <p className="text-gray-600">+254 712 345 678</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl border border-gray-100 hover:border-indigo-200 transition">
            <h3 className="font-semibold text-gray-800 mb-2">Email</h3>
            <p className="text-gray-600">john.kiprotich@example.com</p>
          </div>
        </div>

        {/* Participation Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:border-purple-200">
            <h3 className="text-2xl font-bold text-purple-600">5</h3>
            <p className="text-sm text-gray-600">Projects Voted</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:border-blue-200">
            <h3 className="text-2xl font-bold text-blue-600">3</h3>
            <p className="text-sm text-gray-600">Feedbacks Submitted</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:border-green-200">
            <h3 className="text-2xl font-bold text-green-600">2</h3>
            <p className="text-sm text-gray-600">Forums Attended</p>
          </div>
        </div>

        {/* Project History */}
        <section>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Project Participation History</h3>
          <div className="space-y-4">
            {[
              {
                name: "Road Rehabilitation - Kericho Town",
                date: "June 2025",
                action: "Voted & Commented",
              },
              {
                name: "School Construction - Belgut",
                date: "May 2025",
                action: "Voted",
              },
              {
                name: "Healthcare Access - Kipkelion",
                date: "March 2025",
                action: "Attended Forum & Gave Feedback",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md border border-gray-100 transition"
              >
                <h4 className="font-semibold text-gray-800">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.date} — {item.action}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Call to Action */}
        <section className="text-center">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Need to update your info?</h3>
          <p className="text-sm text-gray-600 mb-4">Contact the CivicVoices admin team or visit the nearest county ICT desk.</p>
          <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full shadow-lg hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300">
            Request Profile Update
          </button>
        </section>
      </div>
    </>
  );
}
