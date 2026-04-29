// ================= BASIC ELECTRONICS (30) =================
const basicQuestions = [
  {
    question: "What is the standard SI unit used to measure electrical resistance in a circuit?",
    options: ["Volt", "Ohm", "Ampere", "Watt"],
    answer: "Ohm"
  },
  {
    question: "Which physical quantity is measured in amperes in an electrical circuit?",
    options: ["Voltage", "Resistance", "Current", "Power"],
    answer: "Current"
  },
  {
    question: "In electrical systems, which unit is used to measure potential difference?",
    options: ["Ohm", "Farad", "Volt", "Henry"],
    answer: "Volt"
  },
  {
    question: "Which component is primarily used to store electrical charge in a circuit?",
    options: ["Inductor", "Resistor", "Diode", "Capacitor"],
    answer: "Capacitor"
  },
  {
    question: "Which component offers opposition to the flow of electric current in a circuit?",
    options: ["Capacitor", "Resistor", "Inductor", "Battery"],
    answer: "Resistor"
  },
  {
    question: "Which passive component is used to store energy in the form of a magnetic field?",
    options: ["Capacitor", "Resistor", "Inductor", "Fuse"],
    answer: "Inductor"
  },
  {
    question: "Which of the following best represents the symbol of a diode in circuit diagrams?",
    options: ["Circle", "Arrow", "Line + Triangle", "Square"],
    answer: "Line + Triangle"
  },
  {
    question: "What is the full form of AC in electrical engineering terminology?",
    options: ["Analog Current", "Active Current", "Alternating Current", "Actual Current"],
    answer: "Alternating Current"
  },
  {
    question: "What does DC stand for in electrical systems?",
    options: ["Direct Current", "Dual Current", "Dynamic Current", "Double Current"],
    answer: "Direct Current"
  },
  {
    question: "Which unit is used to measure electrical power consumed in a circuit?",
    options: ["Volt", "Watt", "Ampere", "Ohm"],
    answer: "Watt"
  },
  {
    question: "Which of the following formulas correctly represents Ohm’s Law?",
    options: ["P = VI", "I = V/R", "V = IR", "All of these"],
    answer: "All of these"
  },
  {
    question: "What is the SI unit of capacitance used for capacitors?",
    options: ["Volt", "Farad", "Henry", "Ohm"],
    answer: "Farad"
  },
  {
    question: "Which unit is used to measure inductance in electrical circuits?",
    options: ["Ohm", "Volt", "Henry", "Farad"],
    answer: "Henry"
  },
  {
    question: "What type of current is supplied by a typical battery?",
    options: ["AC", "DC", "Pulsating", "Alternating"],
    answer: "DC"
  },
  {
    question: "Why is resistor color coding used in electronics?",
    options: ["To measure voltage", "To identify resistance value", "To indicate power", "To show current"],
    answer: "To identify resistance value"
  },
  {
    question: "Which material is most commonly used as a semiconductor in electronics?",
    options: ["Copper", "Iron", "Silicon", "Gold"],
    answer: "Silicon"
  },
  {
    question: "A PN junction is the basic building block of which electronic device?",
    options: ["Transistor", "Capacitor", "Diode", "Resistor"],
    answer: "Diode"
  },
  {
    question: "What is the main application of a Zener diode in circuits?",
    options: ["Switching", "Amplification", "Voltage regulation", "Heating"],
    answer: "Voltage regulation"
  },
  {
    question: "What does LED stand for in electronics?",
    options: ["Low Energy Device", "Light Energy Device", "Light Emitting Diode", "Linear Emitting Device"],
    answer: "Light Emitting Diode"
  },
  {
    question: "What is the conventional direction of current flow in a circuit?",
    options: ["Negative to positive", "Positive to negative", "Both directions", "No direction"],
    answer: "Positive to negative"
  },
  {
    question: "Which of the following is an example of a voltage source?",
    options: ["Resistor", "Inductor", "Battery", "Capacitor"],
    answer: "Battery"
  },
  {
    question: "What does a short circuit condition imply in an electrical system?",
    options: ["High resistance", "No current", "Zero resistance", "High voltage"],
    answer: "Zero resistance"
  },
  {
    question: "What happens in an open circuit condition?",
    options: ["High current flows", "No current flows", "Voltage becomes zero", "Short path created"],
    answer: "No current flows"
  },
  {
    question: "What is the main purpose of using a fuse in an electrical circuit?",
    options: ["Amplification", "Cooling", "Protection from overcurrent", "Switching"],
    answer: "Protection from overcurrent"
  },
  {
    question: "Transformers are primarily used with which type of current?",
    options: ["DC", "AC", "Both AC and DC", "None"],
    answer: "AC"
  },
  {
    question: "Which formula is used to calculate efficiency of a system?",
    options: ["Input/Output", "Voltage/Current", "Output/Input", "Power/Voltage"],
    answer: "Output/Input"
  },
  {
    question: "Which formula is used to calculate resistance using Ohm’s Law?",
    options: ["I/V", "V/I", "P/V", "V×I"],
    answer: "V/I"
  },
  {
    question: "Conductivity is the reciprocal of which property?",
    options: ["Voltage", "Power", "Resistance", "Current"],
    answer: "Resistance"
  },
  {
    question: "Which of the following materials acts as an electrical insulator?",
    options: ["Copper", "Aluminum", "Rubber", "Iron"],
    answer: "Rubber"
  },
  {
    question: "Which of the following materials is a good electrical conductor?",
    options: ["Plastic", "Wood", "Rubber", "Copper"],
    answer: "Copper"
  }
];


// ================= DIGITAL ELECTRONICS (30) =================
const digitalQuestions = [
  {
    question: "Which number system is used in digital electronics to represent data using only two states?",
    options: ["Decimal system", "Binary system (0 & 1)", "Octal system", "Hexadecimal system"],
    answer: "Binary system (0 & 1)"
  },
  {
    question: "What is the output of a NOT gate when the input signal is logic 1?",
    options: ["Remains same", "Becomes logic 0", "Becomes high", "No change"],
    answer: "Becomes logic 0"
  },
  {
    question: "Under what condition does an AND gate produce a logic HIGH (1) output?",
    options: ["When any one input is HIGH", "When all inputs are HIGH", "When all inputs are LOW", "When any one input is LOW"],
    answer: "When all inputs are HIGH"
  },
  {
    question: "When does an OR gate produce a logic HIGH output?",
    options: ["Only when all inputs are HIGH", "When any one input is HIGH", "When all inputs are LOW", "Never"],
    answer: "When any one input is HIGH"
  },
  {
    question: "What does XOR gate output when both inputs are different?",
    options: ["Logic 0", "Logic 1", "Same as input", "Random"],
    answer: "Logic 1"
  },
  {
    question: "Why is a NAND gate called a universal gate?",
    options: ["It works only in analog circuits", "It performs only one operation", "Any logic function can be implemented using it", "It is faster than all gates"],
    answer: "Any logic function can be implemented using it"
  },
  {
    question: "Why is a NOR gate considered a universal gate?",
    options: ["It is used in memory", "It performs only OR operation", "Any logic circuit can be built using it", "It stores data"],
    answer: "Any logic circuit can be built using it"
  },
  {
    question: "What is the primary function of a flip-flop in digital circuits?",
    options: ["Signal amplification", "Data storage (1 bit)", "Signal filtering", "Voltage regulation"],
    answer: "Data storage (1 bit)"
  },
  {
    question: "What is the role of a register in digital systems?",
    options: ["Store multiple bits of data", "Increase voltage", "Control current", "Generate signals"],
    answer: "Store multiple bits of data"
  },
  {
    question: "What type of signal is typically used as a clock in digital circuits?",
    options: ["DC signal", "AC sine wave", "Pulse signal", "Random signal"],
    answer: "Pulse signal"
  },
  {
    question: "How many input bits are processed by a half adder circuit?",
    options: ["1 bit", "2 bits", "3 bits", "4 bits"],
    answer: "2 bits"
  },
  {
    question: "How many bits can a full adder process including carry input?",
    options: ["2 bits", "3 bits", "4 bits", "1 bit"],
    answer: "3 bits"
  },
  {
    question: "What is the function of a multiplexer (MUX)?",
    options: ["Combine outputs", "Select one input from many", "Store data", "Amplify signal"],
    answer: "Select one input from many"
  },
  {
    question: "What is the function of a demultiplexer (DEMUX)?",
    options: ["Combine signals", "Distribute one input to multiple outputs", "Store data", "Amplify signals"],
    answer: "Distribute one input to multiple outputs"
  },
  {
    question: "What does ROM stand for in digital electronics?",
    options: ["Run Only Memory", "Read Only Memory", "Random Output Memory", "Register Output Memory"],
    answer: "Read Only Memory"
  },
  {
    question: "What does RAM stand for in computer memory systems?",
    options: ["Read Access Memory", "Random Access Memory", "Run Access Memory", "Register Access Memory"],
    answer: "Random Access Memory"
  },
  {
    question: "What does a digital counter circuit primarily count?",
    options: ["Voltage", "Current", "Pulses or events", "Power"],
    answer: "Pulses or events"
  },
  {
    question: "What is the function of a decoder in digital electronics?",
    options: ["Convert binary input to output lines", "Convert analog to digital", "Store binary data", "Amplify signal"],
    answer: "Convert binary input to output lines"
  },
  {
    question: "What is the main purpose of an encoder circuit?",
    options: ["Convert input signals into binary code", "Convert binary to analog", "Store data", "Filter signals"],
    answer: "Convert input signals into binary code"
  },
  {
    question: "What does logic level HIGH (1) represent in digital circuits?",
    options: ["Low voltage", "Zero voltage", "High voltage level", "Negative voltage"],
    answer: "High voltage level"
  },
  {
    question: "What does logic level LOW (0) represent in digital systems?",
    options: ["High voltage", "Low voltage level", "Positive voltage", "Maximum voltage"],
    answer: "Low voltage level"
  },
  {
    question: "What does TTL stand for in digital electronics?",
    options: ["Time Trigger Logic", "Total Transistor Logic", "Transistor-Transistor Logic", "Transfer Timing Logic"],
    answer: "Transistor-Transistor Logic"
  },
  {
    question: "What is the full form of CMOS technology?",
    options: ["Current MOS System", "Complementary Metal Oxide Semiconductor", "Control MOS Structure", "Combined MOS System"],
    answer: "Complementary Metal Oxide Semiconductor"
  },
  {
    question: "What is propagation delay in digital circuits?",
    options: ["Voltage drop", "Time taken for output to respond", "Power loss", "Signal gain"],
    answer: "Time taken for output to respond"
  },
  {
    question: "What is the purpose of a shift register?",
    options: ["Store and shift data bits", "Amplify signals", "Generate clock", "Reduce voltage"],
    answer: "Store and shift data bits"
  },
  {
    question: "What is a latch in digital electronics?",
    options: ["A switching device", "A memory element", "A resistor", "A capacitor"],
    answer: "A memory element"
  },
  {
    question: "Why is Karnaugh Map (K-map) used in digital logic design?",
    options: ["To increase complexity", "To simplify Boolean expressions", "To store data", "To amplify signals"],
    answer: "To simplify Boolean expressions"
  },
  {
    question: "What does Boolean algebra deal with in digital systems?",
    options: ["Voltage calculations", "Logical operations", "Current flow", "Power analysis"],
    answer: "Logical operations"
  },
  {
    question: "What is a 'bit' in digital electronics?",
    options: ["Byte unit", "Binary digit (0 or 1)", "Word length", "Signal type"],
    answer: "Binary digit (0 or 1)"
  },
  {
    question: "How many bits are there in one byte in digital systems?",
    options: ["4 bits", "8 bits", "16 bits", "2 bits"],
    answer: "8 bits"
  }
];

// ================= COMMUNICATION (30) =================

const communicationQuestions = [
  {
    question: "What is the full form of AM in communication systems and what does it vary?",
    options: ["Amplitude Modulation", "Analog Modulation", "Angle Modulation", "Automatic Modulation"],
    answer: "Amplitude Modulation"
  },
  {
    question: "In Frequency Modulation (FM), which parameter of the carrier signal is varied?",
    options: ["Amplitude", "Frequency", "Phase", "Power"],
    answer: "Frequency"
  },
  {
    question: "Why is modulation required in communication systems?",
    options: ["To store signals", "To enable long-distance transmission", "To reduce noise only", "To increase voltage"],
    answer: "To enable long-distance transmission"
  },
  {
    question: "What is a carrier signal in communication systems?",
    options: ["Low frequency signal", "High frequency signal used for transmission", "Noise signal", "Baseband signal"],
    answer: "High frequency signal used for transmission"
  },
  {
    question: "What does bandwidth represent in a communication channel?",
    options: ["Voltage level", "Frequency range of signal", "Signal power", "Noise level"],
    answer: "Frequency range of signal"
  },
  {
    question: "In communication systems, what is referred to as noise?",
    options: ["Desired signal", "Unwanted disturbance affecting signal", "Amplified signal", "Carrier wave"],
    answer: "Unwanted disturbance affecting signal"
  },
  {
    question: "What is the primary function of an antenna in wireless communication?",
    options: ["Signal storage", "Signal amplification", "Transmission and reception of signals", "Noise reduction"],
    answer: "Transmission and reception of signals"
  },
  {
    question: "What is demodulation in a communication receiver?",
    options: ["Amplifying signal", "Encoding signal", "Recovering original signal from carrier", "Filtering noise"],
    answer: "Recovering original signal from carrier"
  },
  {
    question: "What is meant by a baseband signal?",
    options: ["Carrier signal", "Original information signal", "Noise signal", "Modulated signal"],
    answer: "Original information signal"
  },
  {
    question: "What is multiplexing in communication systems?",
    options: ["Splitting signals", "Combining multiple signals into one", "Amplifying signals", "Filtering signals"],
    answer: "Combining multiple signals into one"
  },
  {
    question: "What principle does Frequency Division Multiplexing (FDM) use?",
    options: ["Time slots", "Frequency bands", "Code division", "Amplitude variation"],
    answer: "Frequency bands"
  },
  {
    question: "What principle does Time Division Multiplexing (TDM) use?",
    options: ["Frequency division", "Time slots allocation", "Code multiplexing", "Signal amplification"],
    answer: "Time slots allocation"
  },
  {
    question: "What is the full form of PCM in digital communication?",
    options: ["Phase Code Modulation", "Pulse Code Modulation", "Power Code Modulation", "Pulse Carrier Modulation"],
    answer: "Pulse Code Modulation"
  },
  {
    question: "What types of signals are mainly used in communication systems?",
    options: ["Only analog", "Only digital", "Both analog and digital", "None"],
    answer: "Both analog and digital"
  },
  {
    question: "Which medium is used in optical fiber communication?",
    options: ["Electric current", "Magnetic waves", "Light waves", "Sound waves"],
    answer: "Light waves"
  },
  {
    question: "Why are satellites used in communication systems?",
    options: ["Data storage", "Signal amplification only", "Long-distance communication", "Power supply"],
    answer: "Long-distance communication"
  },
  {
    question: "What does attenuation refer to in signal transmission?",
    options: ["Signal gain", "Signal loss over distance", "Noise increase", "Frequency shift"],
    answer: "Signal loss over distance"
  },
  {
    question: "What is the role of an amplifier in communication systems?",
    options: ["Reduce signal strength", "Increase signal strength", "Store signal", "Filter noise"],
    answer: "Increase signal strength"
  },
  {
    question: "What does channel capacity indicate?",
    options: ["Minimum data rate", "Maximum data rate supported", "Voltage level", "Noise level"],
    answer: "Maximum data rate supported"
  },
  {
    question: "Shannon’s theorem is mainly related to which concept?",
    options: ["Noise reduction", "Channel capacity", "Signal amplification", "Modulation"],
    answer: "Channel capacity"
  },
  {
    question: "What does duplex communication mean?",
    options: ["One-way communication", "Two-way communication", "Half communication", "No communication"],
    answer: "Two-way communication"
  },
  {
    question: "What is simplex communication?",
    options: ["Two-way communication", "One-way communication", "Simultaneous communication", "Multiplexed communication"],
    answer: "One-way communication"
  },
  {
    question: "What is half-duplex communication?",
    options: ["Simultaneous communication", "Only transmission", "Communication in both directions but one at a time", "No communication"],
    answer: "Communication in both directions but one at a time"
  },
  {
    question: "What is full-duplex communication?",
    options: ["One-way only", "Two-way simultaneous communication", "Half communication", "No signal"],
    answer: "Two-way simultaneous communication"
  },
  {
    question: "What is signal distortion in communication systems?",
    options: ["Increase in signal strength", "Change in shape of signal", "Noise removal", "Signal storage"],
    answer: "Change in shape of signal"
  },
  {
    question: "What does noise figure represent?",
    options: ["Signal strength", "Noise measurement of system", "Voltage level", "Power gain"],
    answer: "Noise measurement of system"
  },
  {
    question: "What does SNR (Signal-to-Noise Ratio) represent?",
    options: ["Noise to signal ratio", "Signal power compared to noise power", "Voltage ratio", "Frequency ratio"],
    answer: "Signal power compared to noise power"
  },
  {
    question: "What is the main function of a receiver in communication?",
    options: ["Transmit signal", "Store signal", "Receive and process signal", "Amplify only"],
    answer: "Receive and process signal"
  },
  {
    question: "What is the main function of a transmitter?",
    options: ["Receive signal", "Send signal", "Store signal", "Filter signal"],
    answer: "Send signal"
  },
  {
    question: "What is the purpose of a repeater in communication systems?",
    options: ["Reduce signal", "Extend communication range", "Store signal", "Filter noise"],
    answer: "Extend communication range"
  }
];

// ================= COMMON LOGIC =================
let questions = [];
let index = 0;
let score = 0;
let selected = null;

function getRandomQuestions(arr, num) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, num);
}


function startQuiz() {
  const category = document.getElementById("category").value;

  if (category === "Basic Electronics") {
    questions = getRandomQuestions(basicQuestions, 10);
  } else if (category === "Digital Electronics") {
    questions = getRandomQuestions(digitalQuestions, 10);
  } else {
    questions = getRandomQuestions(communicationQuestions, 10);
  }

  index = 0;
  score = 0;

  document.getElementById("home").classList.remove("active");
  document.getElementById("quiz").classList.add("active");

  loadQuestion();
}

function loadQuestion() {
  selected = null;

  const q = questions[index];
  document.getElementById("qno").innerText = `Q ${index + 1}/10`;
  document.getElementById("question").innerText = q.question;

  const optDiv = document.getElementById("options");
  optDiv.innerHTML = "";

  q.options.forEach(opt => {
    const div = document.createElement("div");
    div.className = "option";
    div.innerText = opt;
    div.onclick = () => select(div, opt);
    optDiv.appendChild(div);
  });

  document.getElementById("nextBtn").disabled = true;
}

function select(el, value) {
  if (selected) return;

  selected = value;
  const correct = questions[index].answer;

  document.querySelectorAll(".option").forEach(o => {
    if (o.innerText === correct) o.classList.add("correct");
    if (o.innerText === value && value !== correct) o.classList.add("wrong");
  });

  if (value === correct) score++;

  document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
  index++;
  if (index < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.remove("active");
  document.getElementById("result").classList.add("active");

  let highScore = localStorage.getItem("highScore");
  highScore = highScore ? parseInt(highScore) : 0;

  // 🔥 Update only if higher
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
  }

  // Result screen
  document.getElementById("score").innerText =
    `Score: ${score}/10 | High Score: ${highScore}`;
}