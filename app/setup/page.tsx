import Link from 'next/link';

export default function Setup() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-[#003d06] shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="text-white hover:text-gray-200 mb-2 inline-flex items-center gap-2 transition duration-300">
            <i className="fas fa-arrow-left"></i>
            Back to Home
          </Link>
          <div className="flex items-center gap-3 mt-2">
            <i className="fas fa-bolt text-white text-3xl"></i>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Setup & Installation Guide
            </h1>
          </div>
          <p className="text-gray-200 mt-2">
            Get your Arduino development environment ready in minutes!
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Quick Start Checklist */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-check-circle"></i>
            Quick Start Checklist
          </h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Follow these steps to get started with Arduino programming:
          </p>
          <div className="space-y-4">
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <input type="checkbox" className="mt-1 w-5 h-5 accent-[#003d06] rounded" />
              <span className="text-gray-800">
                <strong>Step 1:</strong> Download and install Arduino IDE
              </span>
            </label>
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <input type="checkbox" className="mt-1 w-5 h-5 accent-[#003d06] rounded" />
              <span className="text-gray-800">
                <strong>Step 2:</strong> Connect your Arduino board via USB cable
              </span>
            </label>
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <input type="checkbox" className="mt-1 w-5 h-5 accent-[#003d06] rounded" />
              <span className="text-gray-800">
                <strong>Step 3:</strong> Install USB drivers (if needed - usually automatic)
              </span>
            </label>
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <input type="checkbox" className="mt-1 w-5 h-5 accent-[#003d06] rounded" />
              <span className="text-gray-800">
                <strong>Step 4:</strong> Open Arduino IDE and select your board type
              </span>
            </label>
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <input type="checkbox" className="mt-1 w-5 h-5 accent-[#003d06] rounded" />
              <span className="text-gray-800">
                <strong>Step 5:</strong> Select the correct COM port
              </span>
            </label>
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <input type="checkbox" className="mt-1 w-5 h-5 accent-[#003d06] rounded" />
              <span className="text-gray-800">
                <strong>Step 6:</strong> Test with the "Blink" example sketch
              </span>
            </label>
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <input type="checkbox" className="mt-1 w-5 h-5 accent-[#003d06] rounded" />
              <span className="text-gray-800">
                <strong>Step 7:</strong> Gather components for your project
              </span>
            </label>
            <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
              <input type="checkbox" className="mt-1 w-5 h-5 accent-[#003d06] rounded" />
              <span className="text-gray-800">
                <strong>Step 8:</strong> Start building your projects!
              </span>
            </label>
          </div>
        </div>

        {/* Download Arduino IDE */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-download"></i>
            Download Arduino IDE
          </h2>
          <p className="text-gray-700 mb-6 leading-relaxed">
            The Arduino IDE (Integrated Development Environment) is the software used to write and 
            upload code to your Arduino board. It's free and available for all platforms.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Arduino IDE 2.0 */}
            <div className="border-2 border-[#003d06] rounded-xl p-6 hover:shadow-lg transition duration-300">
              <h3 className="text-xl font-bold text-[#003d06] mb-3 flex items-center gap-2">
                <i className="fas fa-star"></i>
                Arduino IDE 2.0 (Recommended)
              </h3>
              <p className="text-gray-700 text-sm mb-4">
                Modern interface with autocomplete, better debugging, and improved user experience.
              </p>
              <a 
                href="https://www.arduino.cc/en/software" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#003d06] hover:bg-[#005a0a] text-white font-semibold py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
              >
                <i className="fas fa-download"></i>
                Download IDE 2.0
                <i className="fas fa-external-link-alt text-sm"></i>
              </a>
              <p className="text-xs text-gray-600 mt-2 text-center">
                Windows, macOS, Linux
              </p>
            </div>

            {/* Arduino IDE 1.8 */}
            <div className="border-2 border-gray-300 rounded-xl p-6 hover:shadow-lg transition duration-300">
              <h3 className="text-xl font-bold text-gray-700 mb-3">
                Arduino IDE 1.8 (Legacy)
              </h3>
              <p className="text-gray-700 text-sm mb-4">
                Classic version - stable and lightweight. Good for older computers.
              </p>
              <a 
                href="https://www.arduino.cc/en/software" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
              >
                <i className="fas fa-download"></i>
                Download IDE 1.8
                <i className="fas fa-external-link-alt text-sm"></i>
              </a>
              <p className="text-xs text-gray-600 mt-2 text-center">
                Windows, macOS, Linux
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
            <p className="text-sm text-gray-800 flex items-start gap-2">
              <i className="fas fa-lightbulb text-blue-600 mt-1"></i>
              <span><strong>💡 Tip:</strong> If you're new to Arduino, download IDE 2.0. It has a better interface 
              and helpful features like code autocompletion!</span>
            </p>
          </div>
        </div>

        {/* Installation Steps */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <span>🔧</span> Installation Steps
          </h2>
          
          {/* Windows */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
              <span>🪟</span> Windows Installation
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300 ml-4">
              <li>Download the Windows installer (.exe) from the link above</li>
              <li>Run the installer and click "I Agree" to accept the license</li>
              <li>Keep all installation options checked (drivers are important!)</li>
              <li>Choose installation location and click "Install"</li>
              <li>Wait for installation to complete (may take a few minutes)</li>
              <li>Click "Close" when finished</li>
              <li>Connect your Arduino via USB - drivers should install automatically</li>
            </ol>
          </div>

          {/* macOS */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
              <span>🍎</span> macOS Installation
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300 ml-4">
              <li>Download the macOS zip file from the link above</li>
              <li>Extract the zip file (double-click it)</li>
              <li>Drag the Arduino app to your Applications folder</li>
              <li>Open Arduino IDE from Applications</li>
              <li>If you get a security warning, go to System Preferences → Security & Privacy → Click "Open Anyway"</li>
              <li>Connect your Arduino via USB</li>
            </ol>
          </div>

          {/* Linux */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
              <span>🐧</span> Linux Installation
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300 ml-4">
              <li>Download the Linux package from the link above</li>
              <li>Extract the downloaded file</li>
              <li>Open terminal and navigate to the extracted folder</li>
              <li>Run: <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">sudo ./install.sh</code></li>
              <li>Add your user to the dialout group: <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">sudo usermod -a -G dialout $USER</code></li>
              <li>Log out and log back in for changes to take effect</li>
            </ol>
          </div>
        </div>

        {/* First Time Setup */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <span>🚀</span> First Time Setup
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                1. Connect Your Arduino Board
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Connect your Arduino to your computer using a USB cable. You should see the power LED 
                light up on the board (usually green or red).
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                2. Open Arduino IDE
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Launch the Arduino IDE application you just installed.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                3. Select Your Board Type
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                Go to: <strong>Tools → Board → Arduino AVR Boards → Arduino Uno</strong> (or your board model)
              </p>
              <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded text-sm text-gray-700 dark:text-gray-300">
                Common boards: Arduino Uno, Arduino Nano, Arduino Mega
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                4. Select the Port
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                Go to: <strong>Tools → Port</strong> and select the port with your Arduino
              </p>
              <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded text-sm text-gray-700 dark:text-gray-300">
                <strong>Windows:</strong> Usually COM3, COM4, etc.<br/>
                <strong>macOS:</strong> Usually /dev/cu.usbmodem or /dev/cu.usbserial<br/>
                <strong>Linux:</strong> Usually /dev/ttyACM0 or /dev/ttyUSB0
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                5. Test with Blink Example
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                Let's verify everything works by uploading a test program:
              </p>
              <ol className="list-decimal list-inside space-y-1 text-gray-600 dark:text-gray-300 ml-4">
                <li>Go to: <strong>File → Examples → 01.Basics → Blink</strong></li>
                <li>Click the <strong>Upload button (→)</strong> in the toolbar</li>
                <li>Wait for "Done uploading" message</li>
                <li>The LED on your Arduino (labeled "L" or "LED") should start blinking!</li>
              </ol>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded mt-6">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <strong>✅ Success!</strong> If the LED is blinking, your Arduino setup is complete and 
              you're ready to start building projects!
            </p>
          </div>
        </div>

        {/* Troubleshooting */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <span>🔧</span> Troubleshooting Common Issues
          </h2>
          
          <div className="space-y-4">
            <div className="border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 p-4 rounded">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
                Port Not Showing Up
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li>Try a different USB cable (some cables are charge-only)</li>
                <li>Try a different USB port on your computer</li>
                <li>Restart Arduino IDE</li>
                <li>On Windows: Check Device Manager for driver issues</li>
                <li>On Linux: Make sure you added your user to dialout group</li>
              </ul>
            </div>

            <div className="border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
                Upload Error: "avrdude: stk500_recv(): programmer is not responding"
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li>Make sure you selected the correct board type</li>
                <li>Make sure you selected the correct port</li>
                <li>Close Serial Monitor if it's open</li>
                <li>Press the reset button on Arduino right before uploading</li>
              </ul>
            </div>

            <div className="border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
                "Access Denied" or Permission Error (Linux)
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1">
                <li>Run: <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">sudo usermod -a -G dialout $USER</code></li>
                <li>Log out and log back in</li>
                <li>Alternatively: <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">sudo chmod 666 /dev/ttyACM0</code> (replace with your port)</li>
              </ul>
            </div>

            <div className="border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 p-4 rounded">
              <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
                Still Having Issues?
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Check the official Arduino troubleshooting guide: 
                <a href="https://support.arduino.cc/hc/en-us" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline ml-1">
                  https://support.arduino.cc/hc/en-us
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Components Guide */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <span>📦</span> Components You'll Need
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            For today's training session, make sure you have these components ready:
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-3">
                Project 1: Push-Button LED
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300 text-sm">
                <li>1x Arduino board</li>
                <li>1x LED</li>
                <li>1x Push button</li>
                <li>1x 220Ω resistor</li>
                <li>1x 10kΩ resistor</li>
                <li>Breadboard & jumper wires</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-3">
                Project 2: Traffic Light
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300 text-sm">
                <li>1x Arduino board</li>
                <li>3x LEDs (Red, Yellow, Green)</li>
                <li>1x Push button</li>
                <li>3x 220Ω resistors</li>
                <li>1x 10kΩ resistor</li>
                <li>Breadboard & jumper wires</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Ready to Start */}
        <div className="bg-gradient-to-r from-[#003d06] to-[#005a0a] rounded-xl shadow-lg p-6 md:p-8 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 flex items-center justify-center gap-3">
            <i className="fas fa-rocket"></i>
            Ready to Start Building!
          </h2>
          <p className="mb-6 text-lg">
            Now that your environment is set up, choose a project and start learning:
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/project1" 
              className="bg-white text-[#003d06] hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-md hover:shadow-lg inline-flex items-center justify-center gap-2"
            >
              <i className="fas fa-lightbulb"></i>
              Project 1: LED Switch
            </Link>
            <Link 
              href="/project2" 
              className="bg-white text-[#003d06] hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-md hover:shadow-lg inline-flex items-center justify-center gap-2"
            >
              <i className="fas fa-traffic-light"></i>
              Project 2: Traffic Light
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#003d06] shadow-lg mt-12">
        <div className="container mx-auto px-4 py-6 text-center">
          <Link href="/" className="text-white hover:text-gray-200 inline-flex items-center gap-2 transition duration-300">
            <i className="fas fa-arrow-left"></i>
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  );
}
