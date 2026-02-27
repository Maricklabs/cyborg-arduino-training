import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-[#003d06] shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <i className="fas fa-book text-white text-3xl md:text-4xl"></i>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              CybOrg Arduino Training
            </h1>
          </div>
          <p className="text-gray-200 mt-2">
            Exploring Possibilities • Feeding Curiosity • Nothing is out of reach
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <div className="flex items-center gap-3 mb-4">
            <i className="fas fa-rocket text-[#003d06] text-3xl"></i>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003d06]">
              Welcome to Arduino Training!
            </h2>
          </div>
          <p className="text-gray-700 text-lg mb-4 leading-relaxed">
            Learn to build amazing projects with Arduino microcontrollers. This hands-on training 
            will guide you through two exciting projects with step-by-step tutorials and ready-to-use code.
          </p>
        </div>

        {/* Quick Start */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-bolt"></i>
            Quick Start
          </h2>
          <Link 
            href="/setup" 
            className="inline-flex items-center gap-2 bg-[#003d06] hover:bg-[#005a0a] text-white font-semibold py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-xl"
          >
            <i className="fas fa-download"></i>
            Setup Guide & Installation
            <i className="fas fa-arrow-right"></i>
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Project 1 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
            <div className="bg-[#003d06] p-6">
              <div className="flex items-center gap-3">
                <i className="fas fa-lightbulb text-white text-3xl"></i>
                <h3 className="text-2xl font-bold text-white">Project 1</h3>
              </div>
            </div>
            <div className="p-6">
              <h4 className="text-xl font-semibold text-[#003d06] mb-3">
                Interactive Push-Button Light Switch
              </h4>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Learn how to control an LED with a push button. Press to turn ON, 
                release to turn OFF. Master digital input and output!
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link 
                  href="/project1" 
                  className="flex-1 text-center bg-[#003d06] hover:bg-[#005a0a] text-white font-semibold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center gap-2"
                >
                  <i className="fas fa-arrow-right"></i>
                  View Tutorial
                </Link>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
            <div className="bg-[#003d06] p-6">
              <div className="flex items-center gap-3">
                <i className="fas fa-traffic-light text-white text-3xl"></i>
                <h3 className="text-2xl font-bold text-white">Project 2</h3>
              </div>
            </div>
            <div className="p-6">
              <h4 className="text-xl font-semibold text-[#003d06] mb-3">
                Autonomous Obstacle Light
              </h4>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Build an automated traffic control system! Program LEDs to change from 
                green to red based on sensor input or button press.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link 
                  href="/project2" 
                  className="flex-1 text-center bg-[#003d06] hover:bg-[#005a0a] text-white font-semibold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center gap-2"
                >
                  <i className="fas fa-arrow-right"></i>
                  View Tutorial
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Info Boxes */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300">
            <div className="flex justify-center mb-3">
              <i className="fas fa-graduation-cap text-[#003d06] text-5xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-[#003d06] mb-2 text-center">
              For Students
            </h3>
            <p className="text-gray-700 text-sm text-center">
              Test IoT concepts and build automation systems
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300">
            <div className="flex justify-center mb-3">
              <i className="fas fa-briefcase text-[#003d06] text-5xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-[#003d06] mb-2 text-center">
              For Professionals
            </h3>
            <p className="text-gray-700 text-sm text-center">
              Rapid prototyping and automation tools
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300">
            <div className="flex justify-center mb-3">
              <i className="fas fa-tools text-[#003d06] text-5xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-[#003d06] mb-2 text-center">
              For Makers
            </h3>
            <p className="text-gray-700 text-sm text-center">
              Smart gadgets and interactive projects
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#003d06] shadow-lg mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-white">
          <p className="flex items-center justify-center gap-2">
            <i className="far fa-copyright"></i>
            2026 CybOrg - Arduino Training by Fritz Marick A. Fernandez
          </p>
        </div>
      </footer>
    </div>
  );
}
