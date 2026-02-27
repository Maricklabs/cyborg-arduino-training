import Link from 'next/link';
import CodeBlock from '@/components/CodeBlock';

export default function Project2() {
  const fullCode = `// Autonomous Obstacle Light (Traffic Light System)
// Pin Definitions
const int greenLedPin = 8;     // Green LED pin
const int yellowLedPin = 9;    // Yellow LED pin
const int redLedPin = 10;      // Red LED pin
const int buttonPin = 2;       // Button/Sensor pin

// Variables
int buttonState = 0;           // Current button state
int lastButtonState = 0;       // Previous button state
int currentLight = 0;          // 0=Green, 1=Yellow, 2=Red

void setup() {
  // Initialize LED pins as outputs
  pinMode(greenLedPin, OUTPUT);
  pinMode(yellowLedPin, OUTPUT);
  pinMode(redLedPin, OUTPUT);
  
  // Initialize button pin as input
  pinMode(buttonPin, INPUT);
  
  // Start with green light
  digitalWrite(greenLedPin, HIGH);
  digitalWrite(yellowLedPin, LOW);
  digitalWrite(redLedPin, LOW);
  
  // Initialize serial communication
  Serial.begin(9600);
  Serial.println("Traffic Light System Ready!");
  Serial.println("Press button to change lights");
}

void loop() {
  // Read button state
  buttonState = digitalRead(buttonPin);
  
  // Check if button is pressed (state change from LOW to HIGH)
  if (buttonState == HIGH && lastButtonState == LOW) {
    // Change to next light state
    changeLight();
    
    // Debounce delay
    delay(300);
  }
  
  // Save button state
  lastButtonState = buttonState;
}

void changeLight() {
  // Turn off all lights first
  digitalWrite(greenLedPin, LOW);
  digitalWrite(yellowLedPin, LOW);
  digitalWrite(redLedPin, LOW);
  
  // Move to next light state
  currentLight++;
  if (currentLight > 2) {
    currentLight = 0;  // Reset to green
  }
  
  // Turn on the appropriate light
  switch (currentLight) {
    case 0:  // Green
      digitalWrite(greenLedPin, HIGH);
      Serial.println("GREEN - Go!");
      break;
    case 1:  // Yellow
      digitalWrite(yellowLedPin, HIGH);
      Serial.println("YELLOW - Caution!");
      break;
    case 2:  // Red
      digitalWrite(redLedPin, HIGH);
      Serial.println("RED - Stop!");
      break;
  }
}`;

  const automaticCode = `// Autonomous Traffic Light - Automatic Mode
// This version cycles through lights automatically

const int greenLedPin = 8;
const int yellowLedPin = 9;
const int redLedPin = 10;

void setup() {
  pinMode(greenLedPin, OUTPUT);
  pinMode(yellowLedPin, OUTPUT);
  pinMode(redLedPin, OUTPUT);
  
  Serial.begin(9600);
  Serial.println("Automatic Traffic Light System");
}

void loop() {
  // Green Light - 5 seconds
  digitalWrite(greenLedPin, HIGH);
  digitalWrite(yellowLedPin, LOW);
  digitalWrite(redLedPin, LOW);
  Serial.println("GREEN - Go!");
  delay(5000);
  
  // Yellow Light - 2 seconds
  digitalWrite(greenLedPin, LOW);
  digitalWrite(yellowLedPin, HIGH);
  digitalWrite(redLedPin, LOW);
  Serial.println("YELLOW - Caution!");
  delay(2000);
  
  // Red Light - 5 seconds
  digitalWrite(greenLedPin, LOW);
  digitalWrite(yellowLedPin, LOW);
  digitalWrite(redLedPin, HIGH);
  Serial.println("RED - Stop!");
  delay(5000);
}`;

  const sensorCode = `// Traffic Light with Light Sensor
// Turns red when it gets dark

const int greenLedPin = 8;
const int redLedPin = 10;
const int ldrPin = A0;         // Light Dependent Resistor pin

int lightLevel = 0;
int threshold = 500;           // Adjust based on your lighting

void setup() {
  pinMode(greenLedPin, OUTPUT);
  pinMode(redLedPin, OUTPUT);
  pinMode(ldrPin, INPUT);
  
  Serial.begin(9600);
}

void loop() {
  // Read light sensor
  lightLevel = analogRead(ldrPin);
  
  // Print light level for calibration
  Serial.print("Light Level: ");
  Serial.println(lightLevel);
  
  // If dark, show red; if bright, show green
  if (lightLevel < threshold) {
    // It's dark - RED
    digitalWrite(greenLedPin, LOW);
    digitalWrite(redLedPin, HIGH);
    Serial.println("Status: DARK - RED Light ON");
  } else {
    // It's bright - GREEN
    digitalWrite(greenLedPin, HIGH);
    digitalWrite(redLedPin, LOW);
    Serial.println("Status: BRIGHT - GREEN Light ON");
  }
  
  delay(500);  // Check every half second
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
            <i className="fas fa-traffic-light text-white text-3xl"></i>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Project 2: Autonomous Obstacle Light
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
            Build an automated traffic control system that changes light states based on specific 
            conditions. This project simulates a real traffic light that responds to button presses, 
            sensors, or runs automatically. Perfect for learning state machines and automation!
          </p>
          <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-lg">
            <p className="text-sm text-gray-800 flex items-start gap-2">
              <i className="fas fa-info-circle text-green-600 mt-1"></i>
              <span><strong>Learning Goals:</strong> State machines, Sequential control, Sensor integration, Timing</span>
            </p>
          </div>
        </div>

        {/* Components Needed */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            🛠️ Components Needed
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
            <li>1x Arduino Uno (or compatible board)</li>
            <li>3x LEDs (Green, Yellow, Red)</li>
            <li>1x Push Button (for manual mode)</li>
            <li>3x 220Ω Resistors (for LEDs)</li>
            <li>1x 10kΩ Resistor (for button, optional)</li>
            <li>Optional: 1x Light Sensor (LDR/Photoresistor) for automatic detection</li>
            <li>Optional: 1x 10kΩ Resistor (for LDR voltage divider)</li>
            <li>Breadboard</li>
            <li>Jumper wires</li>
          </ul>
        </div>

        {/* Wiring Diagram */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            🔌 Wiring Instructions
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                LED Connections:
              </h3>
              <ol className="list-decimal list-inside space-y-1 text-gray-600 dark:text-gray-300 ml-4">
                <li><strong>Green LED:</strong> Long leg → 220Ω resistor → Pin 8, Short leg → GND</li>
                <li><strong>Yellow LED:</strong> Long leg → 220Ω resistor → Pin 9, Short leg → GND</li>
                <li><strong>Red LED:</strong> Long leg → 220Ω resistor → Pin 10, Short leg → GND</li>
              </ol>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Button Connection (for manual control):
              </h3>
              <ol className="list-decimal list-inside space-y-1 text-gray-600 dark:text-gray-300 ml-4">
                <li>One side of button → Pin 2</li>
                <li>Same side → GND through 10kΩ resistor</li>
                <li>Other side of button → 5V</li>
              </ol>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Optional - Light Sensor Connection:
              </h3>
              <ol className="list-decimal list-inside space-y-1 text-gray-600 dark:text-gray-300 ml-4">
                <li>One side of LDR → 5V</li>
                <li>Other side of LDR → Pin A0 AND one side of 10kΩ resistor</li>
                <li>Other side of 10kΩ resistor → GND</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Project Variations */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            🎨 Choose Your Version
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            This project has three variations. Start with Version 1 and progress to more advanced versions:
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border-2 border-green-500 rounded-lg p-4">
              <h3 className="font-bold text-green-600 dark:text-green-400 mb-2">Version 1</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                <strong>Button Control:</strong> Press button to cycle through lights (Green → Yellow → Red)
              </p>
            </div>
            <div className="border-2 border-blue-500 rounded-lg p-4">
              <h3 className="font-bold text-blue-600 dark:text-blue-400 mb-2">Version 2</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                <strong>Automatic:</strong> Lights cycle automatically with timed intervals
              </p>
            </div>
            <div className="border-2 border-purple-500 rounded-lg p-4">
              <h3 className="font-bold text-purple-600 dark:text-purple-400 mb-2">Version 3</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                <strong>Sensor-based:</strong> Light changes based on ambient light detection
              </p>
            </div>
          </div>
        </div>

        {/* Version 1 - Button Control */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            💻 Version 1: Button-Controlled Traffic Light
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            This is the main version for the training session. Press the button to cycle through lights:
          </p>
          <CodeBlock code={fullCode} language="cpp" title="project2_traffic_light_button.ino" />
        </div>

        {/* Version 2 - Automatic */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            ⚡ Version 2: Automatic Traffic Light
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Want it to run automatically? Use this version that cycles through lights with timed delays:
          </p>
          <CodeBlock code={automaticCode} language="cpp" title="project2_traffic_light_auto.ino" />
        </div>

        {/* Version 3 - Sensor */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            🌙 Version 3: Light Sensor-Based System
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Advanced! This version uses a light sensor to detect darkness and change the light color:
          </p>
          <CodeBlock code={sensorCode} language="cpp" title="project2_traffic_light_sensor.ino" />
        </div>

        {/* Step by Step */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            📝 Step-by-Step Instructions
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Wire your circuit</h3>
                <p className="text-gray-600 dark:text-gray-300">Connect all three LEDs and the button according to the wiring instructions. Make sure LED polarities are correct!</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Choose your version</h3>
                <p className="text-gray-600 dark:text-gray-300">Select which version you want to build. Start with Version 1 (button control) for the training.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Copy and paste code</h3>
                <p className="text-gray-600 dark:text-gray-300">Copy the corresponding code and paste it into Arduino IDE.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Select board and port</h3>
                <p className="text-gray-600 dark:text-gray-300">Tools → Board → Arduino Uno, then Tools → Port → Select your COM port.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                5
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Upload and test</h3>
                <p className="text-gray-600 dark:text-gray-300">Click Upload (→). After upload, test by pressing the button or observing automatic behavior.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                6
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Monitor serial output</h3>
                <p className="text-gray-600 dark:text-gray-300">Open Serial Monitor (Tools → Serial Monitor) to see status messages and debug information.</p>
              </div>
            </div>
          </div>
        </div>

        {/* How it Works */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            🧠 How It Works (Version 1)
          </h2>
          <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p>
              <strong>1. State Machine:</strong> The system uses a variable <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">currentLight</code> 
              to track which light is currently ON (0=Green, 1=Yellow, 2=Red).
            </p>
            <p>
              <strong>2. Button Detection:</strong> Detects when button changes from LOW to HIGH (button press).
            </p>
            <p>
              <strong>3. State Transition:</strong> When button is pressed, <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">changeLight()</code> 
              function advances to the next state, turning off all LEDs and lighting the appropriate one.
            </p>
            <p>
              <strong>4. Cycling Logic:</strong> After RED (state 2), it cycles back to GREEN (state 0).
            </p>
            <p>
              <strong>5. Serial Feedback:</strong> Prints the current light status to Serial Monitor for debugging.
            </p>
          </div>
        </div>

        {/* Troubleshooting */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            🔧 Troubleshooting
          </h2>
          <div className="space-y-3">
            <div className="border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Only one LED lights up:</strong> Check all LED connections and ensure each has its own 
                220Ω resistor. Verify pin numbers in code match your wiring.
              </p>
            </div>
            <div className="border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Lights skip or double-trigger:</strong> Increase the debounce delay in the code 
                (change 300 to 500ms). Ensure button connections are secure.
              </p>
            </div>
            <div className="border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>Sensor version not working:</strong> Open Serial Monitor to see light readings. 
                Adjust the <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">threshold</code> value based on your environment's lighting.
              </p>
            </div>
            <div className="border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <strong>No LEDs light up:</strong> Check power connections (5V and GND). Verify Arduino is powered. 
                Test each LED individually by connecting directly to 5V through a resistor.
              </p>
            </div>
          </div>
        </div>

        {/* Challenge */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">
            🏆 Challenge Yourself!
          </h2>
          <ul className="space-y-2">
            <li>✨ Add a buzzer that beeps when the light turns RED</li>
            <li>✨ Implement a pedestrian crossing button that triggers a special sequence</li>
            <li>✨ Create a 4-way intersection with two traffic light sets</li>
            <li>✨ Add a countdown timer display using 7-segment displays</li>
            <li>✨ Make yellow LED blink before changing to red</li>
          </ul>
        </div>
      </main>

      {/* Navigation Footer */}
      <footer className="bg-white dark:bg-gray-800 shadow-md mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link href="/project1" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              ← Previous: Project 1
            </Link>
            <Link href="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">
              Back to Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
