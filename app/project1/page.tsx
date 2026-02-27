import Link from 'next/link';
import CodeBlock from '@/components/CodeBlock';

export default function Project1() {
  const fullCode = `// Interactive Push-Button Light Switch
// Pin Definitions
const int buttonPin = 2;    // Pin connected to push button
const int ledPin = 8;       // Pin connected to LED

void setup() {
  // Initialize the LED pin as output
  pinMode(ledPin, OUTPUT);
  
  // Initialize the button pin as input
  pinMode(buttonPin, INPUT);
  
  // Initialize serial communication (for debugging)
  Serial.begin(9600);
  Serial.println("Push-Button Light Switch Ready!");
}

void loop() {
  // Read the state of the button
  int buttonState = digitalRead(buttonPin);
  
  // Control LED based on button state
  if (buttonState == HIGH) {
    // Button is pressed - Turn LED ON
    digitalWrite(ledPin, HIGH);
    Serial.println("Button Pressed - LED ON");
  } else {
    // Button is not pressed - Turn LED OFF
    digitalWrite(ledPin, LOW);
    Serial.println("Button Released - LED OFF");
  }
  
  // Small delay for stability
  delay(100);
}`;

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
            <i className="fas fa-lightbulb text-white text-3xl"></i>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Project 1: Interactive Push-Button Light Switch
            </h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Overview */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-bullseye"></i>
            Project Overview
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            In this project, you'll learn to control an LED using a push button. The LED turns ON 
            when you press the button and turns OFF when you release it. This teaches you 
            the fundamentals of digital input and output in Arduino.
          </p>
          <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-lg">
            <p className="text-sm text-gray-800 flex items-start gap-2">
              <i className="fas fa-info-circle text-green-600 mt-1"></i>
              <span><strong>Learning Goals:</strong> Digital I/O, Button reading, Real-time control, Serial debugging</span>
            </p>
          </div>
        </div>

        {/* Components Needed */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-toolbox"></i>
            Components Needed
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span>1x Arduino Uno (or compatible board)</span>
            </li>
            <li className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span>1x LED (any color)</span>
            </li>
            <li className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span>1x Push Button</span>
            </li>
            <li className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span>1x 220Ω Resistor (for LED)</span>
            </li>
            <li className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span>1x 10kΩ Resistor (for button pull-down, optional if using INPUT_PULLUP)</span>
            </li>
            <li className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span>Breadboard</span>
            </li>
            <li className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span>Jumper wires</span>
            </li>
          </ul>
        </div>

        {/* Wiring Diagram */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-plug"></i>
            Wiring Instructions
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-[#003d06] mb-3 flex items-center gap-2">
                <i className="fas fa-lightbulb text-yellow-500"></i>
                LED Connection:
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li>Connect the LED's long leg (anode/+) to a 220Ω resistor</li>
                <li>Connect the resistor to Arduino <strong>pin 8</strong></li>
                <li>Connect the LED's short leg (cathode/-) to GND</li>
              </ol>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#003d06] mb-3 flex items-center gap-2">
                <i className="fas fa-hand-pointer text-blue-500"></i>
                Button Connection:
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li>Connect one side of the button to Arduino <strong>pin 2</strong></li>
                <li>Connect the same side to GND through a 10kΩ resistor (pull-down)</li>
                <li>Connect the other side of the button to 5V</li>
              </ol>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg mt-4">
              <p className="text-sm text-gray-800 flex items-start gap-2">
                <i className="fas fa-lightbulb text-blue-600 mt-1"></i>
                <span><strong>💡 Tip:</strong> You can simplify the button connection by using INPUT_PULLUP mode. 
                This eliminates the need for the external pull-down resistor. Just connect one side of the 
                button to pin 2 and the other to GND, then change <code className="bg-gray-200 px-2 py-1 rounded">pinMode(buttonPin, INPUT)</code> to <code className="bg-gray-200 px-2 py-1 rounded">pinMode(buttonPin, INPUT_PULLUP)</code> 
                and invert your button logic (HIGH becomes unpressed, LOW becomes pressed).</span>
              </p>
            </div>
          </div>
        </div>

        {/* Step by Step */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-list-ol"></i>
            Step-by-Step Instructions
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#003d06] text-white rounded-full flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h3 className="font-semibold text-[#003d06] flex items-center gap-2">
                  <i className="fas fa-plug"></i>
                  Set up your circuit
                </h3>
                <p className="text-gray-700">Follow the wiring instructions above to connect the LED and button to your Arduino.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#003d06] text-white rounded-full flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h3 className="font-semibold text-[#003d06] flex items-center gap-2">
                  <i className="fas fa-laptop-code"></i>
                  Open Arduino IDE
                </h3>
                <p className="text-gray-700">Launch the Arduino IDE on your computer.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#003d06] text-white rounded-full flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h3 className="font-semibold text-[#003d06] flex items-center gap-2">
                  <i className="fas fa-copy"></i>
                  Copy the code
                </h3>
                <p className="text-gray-700">Copy the complete code from below and paste it into the Arduino IDE.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#003d06] text-white rounded-full flex items-center justify-center font-bold text-lg">
                4
              </div>
              <div>
                <h3 className="font-semibold text-[#003d06] flex items-center gap-2">
                  <i className="fas fa-microchip"></i>
                  Select your board and port
                </h3>
                <p className="text-gray-700">Go to Tools → Board → Select your Arduino model (e.g., Arduino Uno). Then Tools → Port → Select the COM port your Arduino is connected to.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#003d06] text-white rounded-full flex items-center justify-center font-bold text-lg">
                5
              </div>
              <div>
                <h3 className="font-semibold text-[#003d06] flex items-center gap-2">
                  <i className="fas fa-upload"></i>
                  Upload the code
                </h3>
                <p className="text-gray-700">Click the Upload button (→) in the Arduino IDE. Wait for the upload to complete.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-[#003d06] text-white rounded-full flex items-center justify-center font-bold text-lg">
                6
              </div>
              <div>
                <h3 className="font-semibold text-[#003d06] flex items-center gap-2">
                  <i className="fas fa-vial"></i>
                  Test your project
                </h3>
                <p className="text-gray-700">Press and hold the button to turn the LED ON. Release to turn it OFF. Open Serial Monitor (Tools → Serial Monitor) to see debug messages.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Code */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-code"></i>
            Complete Arduino Code
          </h2>
          <p className="text-gray-700 mb-4">
            Copy this code and paste it into your Arduino IDE:
          </p>
          <CodeBlock code={fullCode} language="cpp" title="project1_button_led.ino" />
        </div>

        {/* How it Works */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-brain"></i>
            How It Works
          </h2>
          <div className="space-y-4 text-gray-700">
            <p className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span><strong>1. Pin Configuration:</strong> We define pin 2 for the button input and pin 8 for the LED output.</span>
            </p>
            <p className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span><strong>2. Setup Function:</strong> Configures pin 2 as INPUT (button) and pin 8 as OUTPUT (LED), and initializes serial communication.</span>
            </p>
            <p className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span><strong>3. Loop Function:</strong> Continuously reads the button state using <code className="bg-gray-200 px-2 py-1 rounded">digitalRead()</code>.</span>
            </p>
            <p className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span><strong>4. Direct Control:</strong> If button is HIGH (pressed), LED turns ON. If button is LOW (released), LED turns OFF.</span>
            </p>
            <p className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-600 mt-1"></i>
              <span><strong>5. Serial Debugging:</strong> Status messages are printed to Serial Monitor to help you understand what's happening.</span>
            </p>
          </div>
        </div>

        {/* Troubleshooting */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8 border-l-4 border-[#003d06]">
          <h2 className="text-2xl font-bold text-[#003d06] mb-4 flex items-center gap-3">
            <i className="fas fa-wrench"></i>
            Troubleshooting
          </h2>
          <div className="space-y-3">
            <div className="border-l-4 border-yellow-500 bg-yellow-50 p-4 rounded-lg">
              <p className="text-sm text-gray-800 flex items-start gap-2">
                <i className="fas fa-exclamation-triangle text-yellow-600 mt-1"></i>
                <span><strong>LED doesn't light up:</strong> Check LED polarity (long leg to resistor/pin 8, short leg to GND). 
                Verify resistor connection and that pin 8 is correctly connected.</span>
              </p>
            </div>
            <div className="border-l-4 border-yellow-500 bg-yellow-50 p-4 rounded-lg">
              <p className="text-sm text-gray-800 flex items-start gap-2">
                <i className="fas fa-exclamation-triangle text-yellow-600 mt-1"></i>
                <span><strong>Button doesn't work:</strong> Ensure button is properly seated in breadboard. 
                Check connections to pin 2, 5V, and GND. Verify pull-down resistor is in place.</span>
              </p>
            </div>
            <div className="border-l-4 border-yellow-500 bg-yellow-50 p-4 rounded-lg">
              <p className="text-sm text-gray-800 flex items-start gap-2">
                <i className="fas fa-exclamation-triangle text-yellow-600 mt-1"></i>
                <span><strong>LED stays ON or OFF:</strong> Check your wiring and ensure the button is working. 
                Test the button with a multimeter if available.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Challenge */}
        <div className="bg-gradient-to-r from-[#003d06] to-[#005a0a] rounded-xl shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <i className="fas fa-trophy"></i>
            Challenge Yourself!
          </h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <i className="fas fa-star mt-1"></i>
              <span>Add a second LED that turns ON when the first turns OFF</span>
            </li>
            <li className="flex items-start gap-2">
              <i className="fas fa-star mt-1"></i>
              <span>Implement toggle functionality (press once to turn ON, press again to turn OFF)</span>
            </li>
            <li className="flex items-start gap-2">
              <i className="fas fa-star mt-1"></i>
              <span>Add a buzzer that beeps when the button is pressed</span>
            </li>
            <li className="flex items-start gap-2">
              <i className="fas fa-star mt-1"></i>
              <span>Make the LED fade in and out using PWM instead of just ON/OFF</span>
            </li>
          </ul>
        </div>
      </main>

      {/* Navigation Footer */}
      <footer className="bg-[#003d06] shadow-lg mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link href="/" className="text-white hover:text-gray-200 flex items-center gap-2 transition duration-300">
              <i className="fas fa-arrow-left"></i>
              Back to Home
            </Link>
            <Link href="/project2" className="bg-white hover:bg-gray-100 text-[#003d06] font-semibold py-2 px-6 rounded-lg transition duration-300 flex items-center gap-2">
              Next: Project 2
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
