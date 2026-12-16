import { buildGroveLevels, type LevelBlueprint } from './mapLayout'

const CIRCUIT_GROVE_BLUEPRINTS: LevelBlueprint[] = [
  // Chapter 5 — The Energy Awakening (21–25)
  {
    number: 21,
    chapterId: 'ch-5',
    chapterTitle: 'Chapter 5 — The Energy Awakening',
    title: 'What is Electricity?',
    subtitle: 'Voltage, Current & Resistance',
    nodeType: 'lesson',
    learningObjective: 'Understand Voltage (push), Current (flow), and Resistance (squeeze).',
    story: 'Welcome to Circuit Grove! The ancient energy lamps have gone dark—let’s learn how electricity travels!',
    explain: 'Electrons march through wires when Voltage pushes them. Current is the flow rate, and Resistance slows the flow down.',
    demo: {
      kind: 'electron-flow',
      title: 'See Voltage & Current',
      caption: 'Slide Voltage up and watch electrons race faster toward the forest lamp!',
    },
    activity: {
      type: 'multiple_choice',
      prompt: 'Which electrical quantity acts like the "push" or pressure moving electrons?',
      options: [
        { id: 'a', label: 'Voltage (Volts)', isCorrect: true, buddyFeedback: 'Yes! Voltage is the electrical push.' },
        { id: 'b', label: 'Plastic insulation', isCorrect: false, buddyFeedback: 'Insulation keeps wires safe—Voltage provides the push!' },
      ],
    },
    challenge: {
      type: 'predict_output',
      prompt: 'If Voltage stays the same and you increase Resistance, what happens to Current?',
      options: [
        { id: 'a', label: 'Current decreases (less flow)', isCorrect: true, buddyFeedback: 'Spot on! More resistance squeezes the current.' },
        { id: 'b', label: 'Current becomes infinite', isCorrect: false, buddyFeedback: 'Resistance opposes flow, so current goes down!' },
      ],
    },
    celebration: 'Your first Circuit Grove lantern glows!',
    nextTeaser: 'Next: Learn why circuits need a complete closed loop.',
    badgeReward: 'first-spark',
  },
  {
    number: 22,
    chapterId: 'ch-5',
    chapterTitle: 'Chapter 5 — The Energy Awakening',
    title: 'Circuit Basics',
    subtitle: 'Open vs Closed Circuits',
    nodeType: 'experiment',
    learningObjective: 'Distinguish between a closed loop and an open circuit.',
    story: 'A fallen branch snapped a lantern wire! Let’s see why a single break stops the whole lamp.',
    explain: 'Electrons only flow when there is a complete, unbroken loop from (+) back to (-). A break creates an OPEN circuit.',
    demo: {
      kind: 'circuit-switch',
      title: 'Open vs Closed Switch',
      caption: 'Toggle the switch to close the loop and ignite the lamp.',
    },
    activity: {
      type: 'arrange_sequence',
      prompt: 'Arrange the closed-loop path from Battery (+) to (-):',
      items: [
        { id: '1', label: '1. Battery (+) terminal', correctOrder: 1 },
        { id: '2', label: '2. Closed Switch & Lamp', correctOrder: 2 },
        { id: '3', label: '3. Return Wire to Battery (-)', correctOrder: 3 },
      ],
      buddySuccess: 'Complete loop! Electrons travel smoothly home.',
      buddyHint: 'Start at (+), pass through switch & lamp, return to (-).',
    },
    challenge: {
      type: 'find_mistake',
      prompt: 'A lamp is connected to Battery (+) but the second wire dangles in the air. Why is it OFF?',
      options: [
        { id: 'a', label: 'It is an Open Circuit—no return path to (-)', isCorrect: true, buddyFeedback: 'Exactly! No closed loop = zero current.' },
        { id: 'b', label: 'The wire is too short', isCorrect: false, buddyFeedback: 'It’s not length—it’s the missing return connection!' },
      ],
    },
    celebration: 'The bridge lantern shines bright!',
    nextTeaser: 'Next: Meet the core electronic components.',
  },
  {
    number: 23,
    chapterId: 'ch-5',
    chapterTitle: 'Chapter 5 — The Energy Awakening',
    title: 'Components',
    subtitle: 'Resistors, LEDs, Switches & Capacitors',
    nodeType: 'lesson',
    learningObjective: 'Identify the role of resistors, LEDs, switches, and capacitors.',
    story: 'Buddy found a dusty wooden toolbox packed with colorful electronic parts!',
    explain: 'Resistors limit current, LEDs emit light one way, Switches open/close paths, and Capacitors store tiny bursts of charge.',
    demo: {
      kind: 'resistor-safety',
      title: 'Resistor Gatekeeper Lab',
      caption: 'Adjust Resistance (Ω) to protect the LED from burning out!',
    },
    activity: {
      type: 'match_component',
      prompt: 'Match each component to its job:',
      pairs: [
        { id: '1', left: 'Resistor', right: 'Limits current to protect parts' },
        { id: '2', left: 'LED', right: 'Glows when current flows (+ to -)' },
        { id: '3', left: 'Capacitor', right: 'Stores & smooths electrical charge' },
      ],
      buddySuccess: 'You know every key part in the Grove!',
    },
    challenge: {
      type: 'multiple_choice',
      prompt: 'What happens if you connect an LED directly to a 9V battery with NO resistor?',
      options: [
        { id: 'a', label: 'Too much current rushes in and burns out the LED', isCorrect: true, buddyFeedback: 'Yes! Always pair LEDs with a current-limiting resistor.' },
        { id: 'b', label: 'It turns into a capacitor', isCorrect: false, buddyFeedback: 'It pops from overcurrent!' },
      ],
    },
    celebration: 'Toolkit mastered!',
    nextTeaser: 'Next: Prototype without soldering on a Breadboard!',
  },
  {
    number: 24,
    chapterId: 'ch-5',
    chapterTitle: 'Chapter 5 — The Energy Awakening',
    title: 'Breadboards',
    subtitle: 'Build Your First Virtual Circuit',
    nodeType: 'experiment',
    learningObjective: 'Wire a safe LED + Resistor circuit on a solderless breadboard.',
    story: 'Step inside the Grove Workshop! Here we test circuits on a Breadboard before building permanent hardware.',
    explain: 'Connect Power (+) through a 220Ω Resistor, then through the LED, and back to Ground (-) to close the loop!',
    activity: {
      type: 'multiple_choice',
      prompt: 'Which LED leg connects toward Ground (-)?',
      options: [
        { id: 'a', label: 'Short leg (Cathode / -)', isCorrect: true, buddyFeedback: 'Correct! Long = (+), Short = (-).' },
        { id: 'b', label: 'Long leg (Anode / +)', isCorrect: false, buddyFeedback: 'Long leg goes toward positive power!' },
      ],
    },
    challenge: {
      type: 'circuit_breadboard',
      prompt: 'Wire a working LED circuit on the Virtual Breadboard!',
      goalDescription: 'Add the 3.3V Wire, 220Ω Resistor, Amber LED, and GND Wire, then Test & Verify.',
      requireResistor: true,
      requireLed: true,
      buddySuccess: 'Awesome! Your first breadboard circuit is glowing safely!',
    },
    celebration: 'You built a real prototype on the Virtual Breadboard!',
    nextTeaser: 'Next: Light the Grove in a Chapter 5 Challenge!',
    badgeReward: 'breadboard-builder',
  },
  {
    number: 25,
    chapterId: 'ch-5',
    chapterTitle: 'Chapter 5 — The Energy Awakening',
    title: 'Light the Grove',
    subtitle: 'Chapter 5 LED Challenge',
    nodeType: 'checkpoint',
    learningObjective: 'Verify series/parallel awareness and breadboard safety.',
    story: 'The Twin Lantern Arch needs power! Let’s make sure both lanterns stay independent and safe.',
    explain: 'In Parallel wiring, each lantern has its own branch, so one broken bulb never darkens the rest!',
    demo: {
      kind: 'series-parallel',
      title: 'Series vs Parallel Tester',
      caption: 'Break Lantern A in both modes to see which wiring survives.',
    },
    activity: {
      type: 'predict_output',
      prompt: 'Two LEDs are wired in PARALLEL. If LED 1 burns out, what happens to LED 2?',
      options: [
        { id: 'a', label: 'LED 2 stays brightly lit!', isCorrect: true, buddyFeedback: 'Yes! Parallel branches are independent.' },
        { id: 'b', label: 'LED 2 turns off too', isCorrect: false, buddyFeedback: 'That only happens in Series!' },
      ],
    },
    challenge: {
      type: 'circuit_breadboard',
      prompt: 'Light the Grove Beacon safely using the Virtual Breadboard!',
      goalDescription: 'Connect Power, 220Ω Resistor, LED, and GND to ignite the Grove Beacon.',
      requireResistor: true,
      requireLed: true,
      buddySuccess: 'Chapter 5 Complete! The Grove Beacon blazes across the forest!',
    },
    celebration: 'The Energy Awakening is complete! Welcome to the Arduino Trail.',
    nextTeaser: 'Next: Chapter 6 — Meet the Arduino microcontroller!',
  },
  // Chapter 6 — The Arduino Trail (26–30)
  {
    number: 26,
    chapterId: 'ch-6',
    chapterTitle: 'Chapter 6 — The Arduino Trail',
    title: 'Meet Arduino',
    subtitle: 'Explore the Board & Pins',
    nodeType: 'lesson',
    learningObjective: 'Identify Arduino power pins, digital pins, and USB brain.',
    story: 'Manual switches are fun, but what if we want circuits that think? Meet the Arduino board!',
    explain: 'Arduino is a microcontroller—a tiny programmable computer with Digital Pins (0–13), Analog Pins (A0–A5), 5V, and GND.',
    activity: {
      type: 'match_component',
      prompt: 'Match each Arduino pin group to its purpose:',
      pairs: [
        { id: '1', left: 'Digital Pins (D2–D13)', right: 'Read/write ON (HIGH) or OFF (LOW)' },
        { id: '2', left: 'Analog Pins (A0–A5)', right: 'Read smooth sensor values (0–1023)' },
        { id: '3', left: 'GND Pin', right: '0V Ground return path' },
      ],
      buddySuccess: 'You know your way around an Arduino board!',
    },
    challenge: {
      type: 'multiple_choice',
      prompt: 'Where do you connect a sensor that outputs smooth values like temperature or light?',
      options: [
        { id: 'a', label: 'An Analog Input Pin (A0–A5)', isCorrect: true, buddyFeedback: 'Spot on! Analog pins measure varying levels, not just ON/OFF.' },
        { id: 'b', label: 'The Reset Button', isCorrect: false, buddyFeedback: 'Reset restarts the code—use Analog Pins (A0–A5)!' },
      ],
    },
    celebration: 'Arduino unlocked!',
    nextTeaser: 'Next: Understand Digital Inputs (HIGH and LOW).',
  },
  {
    number: 27,
    chapterId: 'ch-6',
    chapterTitle: 'Chapter 6 — The Arduino Trail',
    title: 'Digital Inputs',
    subtitle: 'HIGH and LOW Signals',
    nodeType: 'lesson',
    learningObjective: 'Read digital button states as HIGH (1) or LOW (0).',
    story: 'How does Arduino know when you press a forest doorbell button?',
    explain: 'Digital Inputs only see two states: HIGH (voltage present, logic 1) or LOW (0V, logic 0).',
    demo: {
      kind: 'gpio-signal',
      title: 'Digital HIGH / LOW Signal',
      caption: 'Toggle the pin between HIGH and LOW to see digital logic in action.',
    },
    activity: {
      type: 'multiple_choice',
      prompt: 'In Arduino code, which function reads whether a digital button pin is HIGH or LOW?',
      options: [
        { id: 'a', label: 'digitalRead(pin)', isCorrect: true, buddyFeedback: 'Yes! digitalRead() checks if a pin is HIGH or LOW.' },
        { id: 'b', label: 'paintScreen()', isCorrect: false, buddyFeedback: 'Use digitalRead(pin) to read digital inputs!' },
      ],
    },
    challenge: {
      type: 'predict_output',
      prompt: 'A button connects Pin 4 to 5V when pressed. When you press it, what does digitalRead(4) return?',
      options: [
        { id: 'a', label: 'HIGH', isCorrect: true, buddyFeedback: 'Exactly! 5V on the pin reads as HIGH.' },
        { id: 'b', label: 'LOW', isCorrect: false, buddyFeedback: '5V means HIGH!' },
      ],
    },
    celebration: 'Digital Inputs mastered!',
    nextTeaser: 'Next: Command LEDs with Digital Outputs!',
  },
  {
    number: 28,
    chapterId: 'ch-6',
    chapterTitle: 'Chapter 6 — The Arduino Trail',
    title: 'Digital Outputs',
    subtitle: 'Control LEDs & Buzzers',
    nodeType: 'experiment',
    learningObjective: 'Use digitalWrite(pin, HIGH/LOW) to control external hardware.',
    story: 'Now let’s flip the direction: instead of listening to a button, Arduino commands an LED!',
    explain: 'First set the pin as OUTPUT, then use digitalWrite(pin, HIGH) to send power or LOW to turn it off.',
    activity: {
      type: 'arrange_sequence',
      prompt: 'Order the steps to blink an LED on Pin 2:',
      items: [
        { id: '1', label: '1. pinMode(2, OUTPUT);', correctOrder: 1 },
        { id: '2', label: '2. digitalWrite(2, HIGH);', correctOrder: 2 },
        { id: '3', label: '3. delay(500);', correctOrder: 3 },
        { id: '4', label: '4. digitalWrite(2, LOW);', correctOrder: 4 },
      ],
      buddySuccess: 'Clean embedded sequence!',
      buddyHint: 'Set pinMode first, then HIGH, wait, then LOW.',
    },
    challenge: {
      type: 'multiple_choice',
      prompt: 'What does `delay(1000);` do in Arduino?',
      options: [
        { id: 'a', label: 'Pauses for 1000 milliseconds (1 second)', isCorrect: true, buddyFeedback: 'Yes! 1000 ms = 1 second.' },
        { id: 'b', label: 'Deletes the code', isCorrect: false, buddyFeedback: 'delay() simply waits in milliseconds!' },
      ],
    },
    celebration: 'You command the pins now!',
    nextTeaser: 'Next: Write and flash your first real Arduino/ESP32 code!',
  },
  {
    number: 29,
    chapterId: 'ch-6',
    chapterTitle: 'Chapter 6 — The Arduino Trail',
    title: 'Your First Arduino Code',
    subtitle: 'setup(), loop() & pinMode()',
    nodeType: 'project',
    learningObjective: 'Write setup() and loop() code in Monaco Editor to blink a virtual microcontroller LED.',
    story: 'Open the Code Workbench! Every Arduino/ESP32 sketch has two core functions: setup() runs once, and loop() repeats forever.',
    explain: 'Fix the code below so Pin 2 turns HIGH, waits 500ms, turns LOW, and waits 500ms—then hit Flash & Run!',
    activity: {
      type: 'predict_output',
      prompt: 'Which function runs ONLY ONCE when the board powers on?',
      options: [
        { id: 'a', label: 'setup()', isCorrect: true, buddyFeedback: 'Correct! setup() initializes pins once; loop() repeats forever.' },
        { id: 'b', label: 'loop()', isCorrect: false, buddyFeedback: 'loop() repeats forever—setup() runs once!' },
      ],
    },
    challenge: {
      type: 'code_completion',
      prompt: 'Make Pin 2 blink ON and OFF in the Monaco Code Editor!',
      starterCode: `const int LED_PIN = 2;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  // Add digitalWrite(LED_PIN, HIGH); and delay(500); above LOW
  digitalWrite(LED_PIN, LOW);
  delay(500);
}`,
      targetPin: 2,
      expectedMode: 'blink',
      hint: 'Add digitalWrite(LED_PIN, HIGH); and delay(500); inside loop() before digitalWrite(LED_PIN, LOW);',
      buddySuccess: 'LOOK AT IT BLINK! Your first microcontroller firmware is alive!',
    },
    celebration: 'Firmware flashed and blinking!',
    nextTeaser: 'Next: Chapter 6 Boss — Build a Traffic-Light System!',
  },
  {
    number: 30,
    chapterId: 'ch-6',
    chapterTitle: 'Chapter 6 — The Arduino Trail',
    title: 'Arduino Boss',
    subtitle: 'Traffic-Light System',
    nodeType: 'boss',
    learningObjective: 'Design and verify a multi-state Red → Green → Yellow traffic light sequence.',
    story: 'The Forest Crossing needs an automated Traffic Light! Lead the intersection safely.',
    explain: 'Remember: Red stops traffic, Green lets it flow, and Yellow warns before Red returns.',
    activity: {
      type: 'arrange_sequence',
      prompt: 'Order the Traffic Light cycle:',
      items: [
        { id: '1', label: '1. RED ON (Stop) for 3000ms', correctOrder: 1 },
        { id: '2', label: '2. GREEN ON (Go) for 3000ms', correctOrder: 2 },
        { id: '3', label: '3. YELLOW ON (Caution) for 1000ms', correctOrder: 3 },
      ],
      buddySuccess: 'Smooth traffic flow!',
      buddyHint: 'Red → Green → Yellow.',
    },
    challenge: {
      type: 'code_completion',
      prompt: 'Program the Traffic Signal Pulse on Pin 2 and Flash & Run!',
      starterCode: `const int SIGNAL_PIN = 2;

void setup() {
  pinMode(SIGNAL_PIN, OUTPUT);
}

void loop() {
  // Pulse HIGH then LOW with delay(500)
  digitalWrite(SIGNAL_PIN, LOW);
  delay(500);
}`,
      targetPin: 2,
      expectedMode: 'blink',
      hint: 'Include digitalWrite(SIGNAL_PIN, HIGH); delay(500); and digitalWrite(SIGNAL_PIN, LOW); delay(500);',
      buddySuccess: 'TRAFFIC SYSTEM ONLINE! You conquered the Arduino Boss!',
    },
    celebration: 'Chapter 6 Complete! Enter the Sensor Forest!',
    nextTeaser: 'Next: Chapter 7 — Teach hardware to see, feel, and measure the world!',
  },
  // Chapter 7 — The Sensor Forest (31–35)
  {
    number: 31,
    chapterId: 'ch-7',
    chapterTitle: 'Chapter 7 — The Sensor Forest',
    title: 'What are Sensors?',
    subtitle: 'Sensing the Physical World',
    nodeType: 'lesson',
    learningObjective: 'Understand how sensors convert physical phenomena into electrical signals.',
    story: 'How does a smart grove know when night falls or when a traveler walks by? Sensors!',
    explain: 'Sensors are the eyes and ears of electronics—they turn light, heat, distance, or motion into voltage readings.',
    demo: {
      kind: 'sensor-threshold',
      title: 'Forest Light Sensor (LDR)',
      caption: 'Slide Sunlight from Night (0) to Noon (4095) and watch the reading change.',
    },
    activity: {
      type: 'match_component',
      prompt: 'Match each sensor to what it measures:',
      pairs: [
        { id: '1', left: 'LDR (Photoresistor)', right: 'Light brightness' },
        { id: '2', left: 'Ultrasonic (HC-SR04)', right: 'Distance using sound waves' },
        { id: '3', left: 'DHT11 / Thermistor', right: 'Temperature' },
      ],
      buddySuccess: 'Sensors turn the real world into numbers your code can understand!',
    },
    challenge: {
      type: 'multiple_choice',
      prompt: 'Why are sensors considered INPUT devices?',
      options: [
        { id: 'a', label: 'They send real-world data INTO the microcontroller', isCorrect: true, buddyFeedback: 'Spot on! Sensors = Input, Motors/LEDs = Output.' },
        { id: 'b', label: 'They only display text', isCorrect: false, buddyFeedback: 'Displays are Outputs; sensors gather Input!' },
      ],
    },
    celebration: 'The Sensor Forest awakens around you!',
    nextTeaser: 'Next: Measure distance with sound waves—the Ultrasonic Sensor!',
  },
  {
    number: 32,
    chapterId: 'ch-7',
    chapterTitle: 'Chapter 7 — The Sensor Forest',
    title: 'Ultrasonic Sensor',
    subtitle: 'Measuring Distance with Echoes',
    nodeType: 'experiment',
    learningObjective: 'Understand Trig/Echo time-of-flight distance measurement.',
    story: 'Just like bats in the canopy, Ultrasonic Sensors use sound echoes to measure how far away an object is!',
    explain: 'The TRIG pin sends an ultrasonic chirp; the ECHO pin listens for the bounce-back. Longer echo time = farther object!',
    activity: {
      type: 'arrange_sequence',
      prompt: 'Order how an Ultrasonic Sensor measures distance:',
      items: [
        { id: '1', label: '1. Send 10µs sound pulse from TRIG pin', correctOrder: 1 },
        { id: '2', label: '2. Sound bounces off the object', correctOrder: 2 },
        { id: '3', label: '3. ECHO pin measures round-trip travel time', correctOrder: 3 },
      ],
      buddySuccess: 'Echolocation mastered!',
      buddyHint: 'Send pulse → Bounce → Measure echo.',
    },
    challenge: {
      type: 'predict_output',
      prompt: 'If the echo returns VERY quickly, is the obstacle close or far?',
      options: [
        { id: 'a', label: 'Very close!', isCorrect: true, buddyFeedback: 'Yes! Short travel time means the object is right in front of you.' },
        { id: 'b', label: 'Miles away', isCorrect: false, buddyFeedback: 'Far objects take longer for sound to return!' },
      ],
    },
    celebration: 'You can measure distance with sound!',
    nextTeaser: 'Next: Read Temperature data!',
  },
  {
    number: 33,
    chapterId: 'ch-7',
    chapterTitle: 'Chapter 7 — The Sensor Forest',
    title: 'Temperature Sensor',
    subtitle: 'Reading Climate Data',
    nodeType: 'lesson',
    learningObjective: 'Interpret temperature sensor data and trigger cooling/heating thresholds.',
    story: 'The Living Tree’s greenhouse needs to stay cozy—not too hot, not too freezing!',
    explain: 'A Temperature Sensor reports degrees Celsius. Your code checks thresholds (e.g., if temp > 30°C, turn ON cooling fan).',
    activity: {
      type: 'multiple_choice',
      prompt: 'Greenhouse Rule: Turn ON fan if `tempC > 28`. Current reading is `tempC = 22`. Should the fan run?',
      options: [
        { id: 'a', label: 'No — 22 is below 28, so keep the fan OFF', isCorrect: true, buddyFeedback: 'Right! Save energy until it actually gets above 28°C.' },
        { id: 'b', label: 'Yes — run fan at full speed', isCorrect: false, buddyFeedback: '22 is not greater than 28!' },
      ],
    },
    challenge: {
      type: 'find_mistake',
      prompt: 'A heater turns ON when `tempC > 25` instead of `tempC < 15`. What happens?',
      options: [
        { id: 'a', label: 'It heats up the room when it’s ALREADY hot!', isCorrect: true, buddyFeedback: 'Great catch! Heaters should turn on when cold (`< 15`).' },
        { id: 'b', label: 'It freezes the sensor', isCorrect: false, buddyFeedback: 'A heater turning on when hot makes it even hotter!' },
      ],
    },
    celebration: 'Greenhouse climate stabilized!',
    nextTeaser: 'Next: Detect movement with a PIR Motion Sensor!',
  },
  {
    number: 34,
    chapterId: 'ch-7',
    chapterTitle: 'Chapter 7 — The Sensor Forest',
    title: 'Motion Sensor',
    subtitle: 'Detecting Movement with PIR',
    nodeType: 'experiment',
    learningObjective: 'Understand Passive Infrared (PIR) motion detection.',
    story: 'Who’s sneaking past the workshop at midnight? A PIR sensor detects warm moving bodies!',
    explain: 'PIR (Passive Infrared) sensors detect sudden changes in infrared heat—like a person or deer walking past—and output HIGH!',
    activity: {
      type: 'multiple_choice',
      prompt: 'What does a PIR sensor detect to trigger motion?',
      options: [
        { id: 'a', label: 'Changes in infrared heat (body warmth)', isCorrect: true, buddyFeedback: 'Yes! Warm bodies moving across its lens trigger HIGH.' },
        { id: 'b', label: 'Wi-Fi passwords', isCorrect: false, buddyFeedback: 'PIR senses infrared heat!' },
      ],
    },
    challenge: {
      type: 'predict_output',
      prompt: 'A PIR sensor outputs HIGH for 3 seconds when a traveler walks by. If `if (motion == HIGH) { digitalWrite(LIGHT, HIGH); }`, what happens?',
      options: [
        { id: 'a', label: 'The security light turns ON automatically when someone approaches', isCorrect: true, buddyFeedback: 'Spot on!' },
        { id: 'b', label: 'The light explodes', isCorrect: false, buddyFeedback: 'It simply lights the path!' },
      ],
    },
    celebration: 'Motion detection online!',
    nextTeaser: 'Next: Build the Automatic Security Light in the Sensor Mission!',
  },
  {
    number: 35,
    chapterId: 'ch-7',
    chapterTitle: 'Chapter 7 — The Sensor Forest',
    title: 'Sensor Mission',
    subtitle: 'Automatic Security Light',
    nodeType: 'checkpoint',
    learningObjective: 'Debug and flash an automatic night/sensor light on the virtual ESP32.',
    story: 'The grove’s automatic night-lamps are backwards—they turn ON at noon and OFF at midnight!',
    explain: 'Fix the comparison operator in the Monaco Editor so the lamp turns ON when dark (`lightLevel < 1500`).',
    activity: {
      type: 'find_mistake',
      prompt: 'If 0 = Pitch Dark and 4095 = Bright Sun, which condition means "It is Dark"?',
      options: [
        { id: 'a', label: 'lightLevel < 1500', isCorrect: true, buddyFeedback: 'Yes! Lower numbers mean darker.' },
        { id: 'b', label: 'lightLevel > 1500', isCorrect: false, buddyFeedback: 'Greater than 1500 means bright daylight!' },
      ],
    },
    challenge: {
      type: 'debugging',
      prompt: 'Fix the Night-Lamp bug (`lightLevel > 1500` → `lightLevel < 1500`) and Flash & Run!',
      starterCode: `const int LAMP_PIN = 2;
int lightLevel = 400; // 0 = Dark, 4095 = Bright

void loop() {
  // BUG: Fix > to < so it lights up when dark!
  if (lightLevel > 1500) {
    digitalWrite(LAMP_PIN, HIGH);
  } else {
    digitalWrite(LAMP_PIN, LOW);
  }
}`,
      targetPin: 2,
      expectedMode: 'sensor-threshold',
      hint: 'Change `lightLevel > 1500` to `lightLevel < 1500` and click Flash & Run.',
      buddySuccess: 'Night-Lamp fixed! Chapter 7 complete!',
    },
    celebration: 'The Sensor Forest glows at dusk!',
    nextTeaser: 'Next: Chapter 8 — Connect devices wirelessly with ESP32 & IoT!',
  },
  // Chapter 8 — The Connected World (36–40)
  {
    number: 36,
    chapterId: 'ch-8',
    chapterTitle: 'Chapter 8 — The Connected World',
    title: 'Meet ESP32',
    subtitle: 'Wi-Fi & Bluetooth Powerhouse',
    nodeType: 'lesson',
    learningObjective: 'Compare ESP32 capabilities (3.3V logic, built-in Wi-Fi/BLE, dual core) with basic boards.',
    story: 'Behold the ESP32! It’s fast, runs on 3.3V, and has Wi-Fi + Bluetooth built right onto the chip!',
    explain: 'With ESP32, your sensors don’t just blink locally—they can talk to phones, cloud dashboards, and other devices.',
    activity: {
      type: 'multiple_choice',
      prompt: 'What major wireless features are built directly into the ESP32?',
      options: [
        { id: 'a', label: 'Both Wi-Fi and Bluetooth', isCorrect: true, buddyFeedback: 'Yes! That’s why ESP32 is the king of DIY IoT.' },
        { id: 'b', label: 'Only floppy disks', isCorrect: false, buddyFeedback: 'ESP32 has built-in Wi-Fi and Bluetooth!' },
      ],
    },
    challenge: {
      type: 'multiple_choice',
      prompt: 'What logic voltage do ESP32 GPIO pins use?',
      options: [
        { id: 'a', label: '3.3V', isCorrect: true, buddyFeedback: 'Spot on! Always remember ESP32 uses 3.3V logic.' },
        { id: 'b', label: '120V', isCorrect: false, buddyFeedback: '3.3V DC!' },
      ],
    },
    celebration: 'ESP32 unlocked!',
    nextTeaser: 'Next: How does Wi-Fi connect devices across a network?',
  },
  {
    number: 37,
    chapterId: 'ch-8',
    chapterTitle: 'Chapter 8 — The Connected World',
    title: 'Wi-Fi Basics',
    subtitle: 'SSID, Router & IP Address',
    nodeType: 'lesson',
    learningObjective: 'Understand SSID, Router, and IP Address in wireless networking.',
    story: 'Your ESP32 wants to send temperature data across the canopy. First, it needs to join Wi-Fi!',
    explain: 'Wi-Fi uses radio waves to connect to a Router (named by its SSID). The router gives your device a unique address called an IP Address.',
    activity: {
      type: 'match_component',
      prompt: 'Match each Wi-Fi term to its meaning:',
      pairs: [
        { id: '1', left: 'SSID', right: 'The name of the Wi-Fi network' },
        { id: '2', left: 'IP Address', right: 'Unique network address (e.g. 192.168.1.42)' },
        { id: '3', left: 'Router', right: 'Directs traffic between devices & internet' },
      ],
      buddySuccess: 'Connected! Your ESP32 has an IP address.',
    },
    challenge: {
      type: 'multiple_choice',
      prompt: 'Why does every device on a Wi-Fi network need an IP Address?',
      options: [
        { id: 'a', label: 'So data packets know exactly which device to reach', isCorrect: true, buddyFeedback: 'Like a street address for data packets!' },
        { id: 'b', label: 'To make the LED brighter', isCorrect: false, buddyFeedback: 'IP addresses route network data!' },
      ],
    },
    celebration: 'Wi-Fi signal locked at 100%!',
    nextTeaser: 'Next: Short-range magic with Bluetooth!',
  },
  {
    number: 38,
    chapterId: 'ch-8',
    chapterTitle: 'Chapter 8 — The Connected World',
    title: 'Bluetooth Basics',
    subtitle: 'Device-to-Device Pairing',
    nodeType: 'experiment',
    learningObjective: 'Compare Bluetooth (short-range, low power) with Wi-Fi.',
    story: 'Deep in the forest where there’s no Wi-Fi router, Buddy still wants to control a lantern from a phone!',
    explain: 'Bluetooth connects two devices directly over short distances (~10m) using very little battery—great for wearables and phone remotes!',
    activity: {
      type: 'multiple_choice',
      prompt: 'When is Bluetooth (BLE) better than Wi-Fi?',
      options: [
        { id: 'a', label: 'Short-range, low-power phone-to-device control without a router', isCorrect: true, buddyFeedback: 'Yes! BLE sips battery and needs no router.' },
        { id: 'b', label: 'Streaming data across continents', isCorrect: false, buddyFeedback: 'For long-distance cloud data, you want Wi-Fi/Internet!' },
      ],
    },
    challenge: {
      type: 'predict_output',
      prompt: 'You walk 200 meters away from a Bluetooth beacon in the forest. What happens?',
      options: [
        { id: 'a', label: 'The Bluetooth connection drops out of range', isCorrect: true, buddyFeedback: 'Right! Bluetooth is built for short range (~10–30m).' },
        { id: 'b', label: 'It boosts to 10x speed', isCorrect: false, buddyFeedback: 'Signal weakens and disconnects at long range!' },
      ],
    },
    celebration: 'Bluetooth pairing complete!',
    nextTeaser: 'Next: Connect sensors to the cloud—Internet of Things!',
  },
  {
    number: 39,
    chapterId: 'ch-8',
    chapterTitle: 'Chapter 8 — The Connected World',
    title: 'Internet of Things',
    subtitle: 'Sensors → Cloud → Dashboard',
    nodeType: 'lesson',
    learningObjective: 'Trace end-to-end IoT data flow from Sensor to Cloud to User.',
    story: 'Put sensors, ESP32, and Wi-Fi together and you get IoT—the Internet of Things!',
    explain: 'In IoT: 1) Sensor measures data → 2) ESP32 reads & sends it over Wi-Fi → 3) Cloud stores it → 4) Your app displays or triggers alerts!',
    activity: {
      type: 'arrange_sequence',
      prompt: 'Order the IoT Soil Monitor data pipeline:',
      items: [
        { id: '1', label: '1. Soil Sensor measures dry roots', correctOrder: 1 },
        { id: '2', label: '2. ESP32 sends reading via Wi-Fi', correctOrder: 2 },
        { id: '3', label: '3. Cloud Dashboard alerts the Keeper', correctOrder: 3 },
      ],
      buddySuccess: 'End-to-end IoT pipeline complete!',
      buddyHint: 'Measure → Transmit → Display/Alert.',
    },
    challenge: {
      type: 'multiple_choice',
      prompt: 'Which example is a true IoT system?',
      options: [
        { id: 'a', label: 'A smart greenhouse sending live moisture alerts to your phone over the internet', isCorrect: true, buddyFeedback: 'Yes! Physical sensors connected to the internet.' },
        { id: 'b', label: 'An unplugged toaster', isCorrect: false, buddyFeedback: 'Needs sensors + connectivity!' },
      ],
    },
    celebration: 'You’re ready for the Circuit Grove Final Boss!',
    nextTeaser: 'BOSS LEVEL: Restore the Ancient Heart-Lamp & unlock Code Branch!',
  },
  {
    number: 40,
    chapterId: 'ch-8',
    chapterTitle: 'Chapter 8 — The Connected World',
    title: 'Circuit Guardian',
    subtitle: 'Grove 2 Boss — IoT Mini-Project',
    nodeType: 'boss',
    learningObjective: 'Combine ESP32 GPIO 2, Breadboard wiring, Resistor protection, and LED to restore the Heart-Lamp.',
    story: 'The Ancient Heart-Lamp at the summit of Circuit Grove awaits! Wire it to ESP32 GPIO 2 and restore the Grove’s light!',
    explain: 'Connect GPIO 2 Wire, 220Ω Resistor, Amber LED, and GND Wire, make sure GPIO 2 is HIGH, and Test & Verify!',
    activity: {
      type: 'multiple_choice',
      prompt: 'Pre-flight Check: Which 3 parts protect and complete the ESP32 Heart-Lamp circuit?',
      options: [
        { id: 'a', label: 'GPIO 2 (3.3V), a 220Ω Resistor, and the LED returning to GND', isCorrect: true, buddyFeedback: '100% ready! Wire it up!' },
        { id: 'b', label: 'A loose wire with no GND', isCorrect: false, buddyFeedback: 'Always close the loop to GND with a resistor!' },
      ],
    },
    challenge: {
      type: 'practical_project',
      prompt: 'BOSS PROJECT: Wire the ESP32 Heart-Lamp on the Virtual Breadboard!',
      goalDescription: 'Connect GPIO 2 Wire, 220Ω Resistor, Amber LED, and GND Wire, then Test & Verify!',
      requireResistor: true,
      requireLed: true,
      requireEsp32: true,
      buddySuccess: 'VICTORY!! The Ancient Heart-Lamp blazes! You are the Circuit Guardian!',
    },
    celebration: 'GROVE 2 COMPLETE! You earned the Luminous Amber Fruit and unlocked Code Branch!',
    nextTeaser: 'Welcome to Grove 3: Code Branch (Levels 41–60) — Python, Algorithms & Web!',
    fruitReward: 'Luminous Amber Fruit',
    badgeReward: 'master-of-sparks',
  },
]

export const CIRCUIT_GROVE_LEVELS = buildGroveLevels('circuit-grove', CIRCUIT_GROVE_BLUEPRINTS)
