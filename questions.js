/* =========================================================================
   QUIZ COMPETITION 2027 — COMPLETE QUESTION BANK & LIVE STUDIO ADAPTER
   Classes 1–10 | Subjects: maths, science, sst, english, computer, gk
   Levels: easy (100% all-correct -> MUNCH), normal (Milkybar), hard (Silk)
   Developers: Rudra Kumar & Kumar Prakriti
   ========================================================================= */

const DEFAULT_APP_SETTINGS = {
  easyReward: "🧇 MUNCH",
  normalReward: "🤍 Milkybar",
  hardReward: "🍫 Silk",
  questionsPerRound: 5,
  timerSeconds: 10,
  devNames: "Rudra Kumar & Kumar Prakriti",
  strictAllCorrect: true
};

const SUBJECT_LIST = [
  { id: "maths", label: "Mathematics", icon: "📐" },
  { id: "science", label: "Science", icon: "🔬" },
  { id: "sst", label: "Social Science", icon: "🌍" },
  { id: "english", label: "English", icon: "📚" },
  { id: "computer", label: "Computer", icon: "💻" },
  { id: "gk", label: "General Knowledge", icon: "🧠" }
];

const CLASS_6_EASY_PART_1 = {
  maths: [
    { q: "What is the smallest 6-digit number?", opts: ["99,999", "1,00,000", "1,00,001", "10,000"], ans: 1 },
    { q: "What is the place value of 7 in 4,72,815?", opts: ["700", "7,000", "70,000", "7,00,000"], ans: 2 },
    { q: "Round 684 to the nearest hundred.", opts: ["600", "680", "700", "690"], ans: 2 },
    { q: "Solve: 4,528 + 3,194", opts: ["7,712", "7,722", "7,622", "7,822"], ans: 1 },
    { q: "Solve: 9,000 - 4,675", opts: ["4,425", "4,325", "5,325", "4,335"], ans: 1 },
    { q: "Find the product of 125 and 8.", opts: ["900", "1,000", "1,250", "800"], ans: 1 },
    { q: "Divide 1,440 by 12.", opts: ["110", "120", "140", "12"], ans: 1 },
    { q: "Write LXXIV in Hindu-Arabic numerals.", opts: ["64", "74", "84", "66"], ans: 1 },
    { q: "How many factors does 12 have?", opts: ["4", "5", "6", "8"], ans: 2 },
    { q: "Which list shows the first four multiples of 9?", opts: ["9, 18, 27, 36", "9, 16, 25, 36", "3, 6, 9, 12", "9, 19, 29, 39"], ans: 0 },
    { q: "Is 48 divisible by 6?", opts: ["Yes", "No", "Only on Sundays", "Only if odd"], ans: 0 },
    { q: "Find the HCF of 8 and 12.", opts: ["2", "4", "6", "24"], ans: 1 },
    { q: "Find the LCM of 4 and 6.", opts: ["2", "6", "12", "24"], ans: 2 },
    { q: "What fraction of an hour is 15 minutes?", opts: ["1/2", "1/3", "1/4", "3/4"], ans: 2 },
    { q: "Compare 3/5 and 2/5.", opts: ["3/5 < 2/5", "3/5 > 2/5", "3/5 = 2/5", "Cannot compare"], ans: 1 }
  ],
  science: [
    { q: "What is the main source of food energy for almost all living things on Earth?", opts: ["The Moon", "The Sun", "Wind", "Coal"], ans: 1 },
    { q: "Which vitamin is essential for good eyesight?", opts: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], ans: 0 },
    { q: "Deficiency of Vitamin C causes which disease?", opts: ["Rickets", "Scurvy", "Goitre", "Anaemia"], ans: 1 },
    { q: "Name one plant fiber used to make cotton cloth.", opts: ["Silk", "Wool", "Cotton", "Nylon"], ans: 2 },
    { q: "Are iron nails opaque, translucent, or transparent?", opts: ["Opaque", "Translucent", "Transparent", "Gaseous"], ans: 0 },
    { q: "What happens to sugar when stirred in warm water?", opts: ["It turns into stone", "It dissolves", "It floats as solid blocks", "It boils away"], ans: 1 },
    { q: "Which process separates insoluble solid particles by pouring off the liquid?", opts: ["Decantation", "Evaporation", "Freezing", "Sublimation"], ans: 0 },
    { q: "Which part of a plant anchors it in the soil and absorbs water?", opts: ["Flower", "Leaf", "Root", "Fruit"], ans: 2 },
    { q: "Name the green pigment in leaves that helps make food.", opts: ["Melanin", "Haemoglobin", "Chlorophyll", "Keratin"], ans: 2 },
    { q: "Which joint allows movement in all directions, like the shoulder joint?", opts: ["Hinge joint", "Ball-and-socket joint", "Fixed joint", "Gliding joint only"], ans: 1 },
    { q: "Which hard structure inside the human body protects the brain?", opts: ["Ribcage", "Skull", "Pelvis", "Femur"], ans: 1 },
    { q: "What is the natural habitat of a camel?", opts: ["Arctic ice", "Desert", "Deep ocean", "Coral reef"], ans: 1 },
    { q: "Which adaptation helps fish swim in water?", opts: ["Feathers", "Fins and streamlined body", "Hooves", "Wings"], ans: 1 },
    { q: "What is the SI unit of length?", opts: ["Kilogram", "Second", "Meter (m)", "Litre"], ans: 2 },
    { q: "Is the motion of a swinging pendulum periodic or rectilinear?", opts: ["Periodic motion", "Rectilinear motion", "Circular only", "Stationary"], ans: 0 }
  ],
  sst: [
    { q: "What is the study of the past called?", opts: ["Geography", "History", "Civics", "Astronomy"], ans: 1 },
    { q: "Which period of human history is marked by early stone tools?", opts: ["Stone Age", "Iron Age", "Space Age", "Bronze Age only"], ans: 0 },
    { q: "Which river valley was home to the Harappan Civilization?", opts: ["Ganga River valley", "Indus River valley", "Narmada valley", "Kaveri valley"], ans: 1 },
    { q: "Which is the oldest of the four Vedas?", opts: ["Samaveda", "Yajurveda", "Rigveda", "Atharvaveda"], ans: 2 },
    { q: "Who founded Buddhism?", opts: ["Mahavira", "Siddhartha Gautama (Buddha)", "Ashoka", "Chandragupta"], ans: 1 },
    { q: "Which Mauryan ruler spread Dhamma?", opts: ["Bimbisara", "Ashoka", "Harsha", "Akbar"], ans: 1 },
    { q: "What is a globe?", opts: ["A flat wall map", "A small spherical model of the Earth", "A compass needle", "A weather balloon"], ans: 1 },
    { q: "Which imaginary line at 0° latitude divides Earth into two hemispheres?", opts: ["Prime Meridian", "Tropic of Capricorn", "Equator", "International Date Line"], ans: 2 },
    { q: "Which line at 0° longitude passes near Greenwich?", opts: ["Equator", "Prime Meridian", "Tropic of Cancer", "Antarctic Circle"], ans: 1 },
    { q: "How many continents are there on Earth?", opts: ["5", "6", "7", "8"], ans: 2 },
    { q: "Which is the largest ocean on Earth?", opts: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"], ans: 2 },
    { q: "Which mountain range lies to the north of India?", opts: ["Aravalli", "Himalayas", "Western Ghats", "Vindhyas"], ans: 1 },
    { q: "What is the capital of India?", opts: ["Mumbai", "Kolkata", "New Delhi", "Chennai"], ans: 2 },
    { q: "What is the southernmost tip of mainland India?", opts: ["Indira Point", "Kanyakumari", "Rameswaram", "Dwarka"], ans: 1 },
    { q: "What does diversity in society mean?", opts: ["Everyone is identical", "Differences in culture, language, food, and lifestyle", "Only one religion exists", "No festivals are celebrated"], ans: 1 }
  ],
  english: [
    { q: "Identify the noun in: 'The dog barked loudly.'", opts: ["barked", "loudly", "dog", "The"], ans: 2 },
    { q: "What is the plural of 'child'?", opts: ["Childs", "Childrens", "Children", "Childes"], ans: 2 },
    { q: "What is the plural of 'box'?", opts: ["Boxs", "Boxes", "Boxen", "Boxies"], ans: 1 },
    { q: "Identify the pronoun in: 'Riya lost her pencil.'", opts: ["Riya", "lost", "her", "pencil"], ans: 2 },
    { q: "Fill in the blank: 'Birds ___ in the sky.'", opts: ["fly", "flies", "flying", "flew yesterday"], ans: 0 },
    { q: "Identify the adjective in: 'He wore a red shirt.'", opts: ["wore", "red", "shirt", "He"], ans: 1 },
    { q: "Fill in the blank: 'She ate ___ apple.'", opts: ["a", "an", "the", "few"], ans: 1 },
    { q: "Fill in the blank: '___ sun rises in the east.'", opts: ["A", "An", "The", "Some"], ans: 2 },
    { q: "What is the past tense of 'go'?", opts: ["Goes", "Going", "Went", "Gone"], ans: 2 },
    { q: "What is the past tense of 'play'?", opts: ["Plays", "Played", "Playing", "Playd"], ans: 1 },
    { q: "Choose the correct preposition: 'The book is ___ the table.'", opts: ["on", "into", "across", "between"], ans: 0 },
    { q: "Join with a conjunction: 'I wanted to play ___ it started raining.'", opts: ["so", "but", "or", "because of"], ans: 1 },
    { q: "Identify the adverb in: 'She spoke softly.'", opts: ["She", "spoke", "softly", "none"], ans: 2 },
    { q: "Which word is an antonym (opposite) of 'brave'?", opts: ["Bold", "Fearless", "Timid", "Heroic"], ans: 2 },
    { q: "Which word is an antonym (opposite) of 'ancient'?", opts: ["Old", "Modern", "Historic", "Past"], ans: 1 }
  ],
  computer: [
    { q: "What does CPU stand for?", opts: ["Central Processing Unit", "Computer Power Unit", "Central Program Utility", "Core Processing User"], ans: 0 },
    { q: "Which part of the computer is called its 'brain'?", opts: ["Monitor", "CPU", "Keyboard", "Mouse"], ans: 1 },
    { q: "Which pair contains two input devices?", opts: ["Monitor and Printer", "Keyboard and Mouse", "Speaker and Projector", "Scanner and Monitor"], ans: 1 },
    { q: "Which pair contains two output devices?", opts: ["Mouse and Joystick", "Monitor and Printer", "Keyboard and Microphone", "Webcam and Mouse"], ans: 1 },
    { q: "What is computer hardware?", opts: ["Physical parts you can touch", "Only web browsers", "Typed documents", "Computer viruses"], ans: 0 },
    { q: "What is computer software?", opts: ["Programs and instructions telling hardware what to do", "The metal case", "Power cables", "Monitor glass"], ans: 0 },
    { q: "Which option is an example of system software (operating system)?", opts: ["Windows", "MS Paint", "Calculator app", "Notepad file"], ans: 0 },
    { q: "Which key deletes the character to the left of the cursor?", opts: ["Backspace", "Shift", "Alt", "Tab"], ans: 0 },
    { q: "Which key starts a new line or paragraph in a text editor?", opts: ["Enter", "Escape", "Spacebar", "Num Lock"], ans: 0 },
    { q: "What does Ctrl + C do in most programs?", opts: ["Pastes items", "Copies selected items", "Deletes file", "Closes window"], ans: 1 },
    { q: "What does Ctrl + V do in most programs?", opts: ["Pastes copied items", "Cuts text", "Prints page", "Refreshes browser"], ans: 0 },
    { q: "What does Ctrl + S do?", opts: ["Saves the current file", "Starts a slideshow", "Opens settings", "Mutes audio"], ans: 0 },
    { q: "Which pointing device clicks and drags items on screen?", opts: ["Mouse", "Speaker", "Printer", "UPS"], ans: 0 },
    { q: "What is a folder used for on a computer?", opts: ["Organizing and storing files", "Cooling the processor", "Printing ink", "Charging batteries"], ans: 0 },
    { q: "Which pair lists two storage devices?", opts: ["SSD and Pen drive", "Mouse and Keyboard", "Monitor and Speaker", "Webcam and Mic"], ans: 0 }
  ],
  gk: [
    { q: "What is the national bird of India?", opts: ["Sparrow", "Indian peafowl (Peacock)", "Eagle", "Parrot"], ans: 1 },
    { q: "What is the national animal of India?", opts: ["Lion", "Bengal tiger", "Leopard", "Elephant"], ans: 1 },
    { q: "What is the national flower of India?", opts: ["Rose", "Lotus", "Sunflower", "Marigold"], ans: 1 },
    { q: "How many colors are in a rainbow?", opts: ["5", "6", "7", "8"], ans: 2 },
    { q: "Which planet has visible rings around it?", opts: ["Mars", "Saturn", "Mercury", "Venus"], ans: 1 },
    { q: "How many days are in a leap year?", opts: ["364", "365", "366", "367"], ans: 2 },
    { q: "Name the largest mammal in the world.", opts: ["African elephant", "Blue whale", "Giraffe", "Hippopotamus"], ans: 1 },
    { q: "Name the fastest land animal.", opts: ["Tiger", "Cheetah", "Horse", "Greyhound"], ans: 1 },
    { q: "Which continent is India in?", opts: ["Europe", "Africa", "Asia", "Australia"], ans: 2 },
    { q: "What is the currency of India?", opts: ["Dollar", "Indian Rupee (₹)", "Yen", "Euro"], ans: 1 },
    { q: "How many players are on a standard cricket team on the field?", opts: ["9", "10", "11", "12"], ans: 2 },
    { q: "Who is known as the 'Father of the Nation' in India?", opts: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhas Chandra Bose", "Sardar Patel"], ans: 1 },
    { q: "When is Independence Day celebrated in India?", opts: ["January 26", "August 15", "October 2", "November 14"], ans: 1 },
    { q: "When is Republic Day celebrated in India?", opts: ["January 26", "August 15", "April 14", "September 5"], ans: 0 },
    { q: "Which is the longest river in India?", opts: ["Yamuna", "Brahmaputra", "Ganga", "Godavari"], ans: 2 }
  ]
};

const CLASS_6_EASY_PART_2 = {
  maths: [
    { q: "Add: 2/7 + 3/7", opts: ["5/14", "5/7", "1/7", "6/7"], ans: 1 },
    { q: "Write 0.75 as a fraction in simplest form.", opts: ["1/2", "3/4", "7/10", "4/5"], ans: 1 },
    { q: "Convert 3.4 to a decimal with two places after the point.", opts: ["3.04", "3.40", "34.0", "0.34"], ans: 1 },
    { q: "How many centimeters are in 2.5 meters?", opts: ["25 cm", "250 cm", "2,500 cm", "125 cm"], ans: 1 },
    { q: "Convert 4,500 grams into kilograms.", opts: ["0.45 kg", "4.5 kg", "45 kg", "450 kg"], ans: 1 },
    { q: "Find the perimeter of a square of side 9 cm.", opts: ["18 cm", "27 cm", "36 cm", "81 sq cm"], ans: 2 },
    { q: "Find the area of a rectangle of length 8 cm and breadth 5 cm.", opts: ["13 cm", "26 cm", "40 sq cm", "80 sq cm"], ans: 2 },
    { q: "How many sides does a pentagon have?", opts: ["4", "5", "6", "8"], ans: 1 },
    { q: "Name the type of angle that measures 45°.", opts: ["Acute angle", "Right angle", "Obtuse angle", "Straight angle"], ans: 0 },
    { q: "Name the type of angle that measures 120°.", opts: ["Acute angle", "Right angle", "Obtuse angle", "Zero angle"], ans: 2 },
    { q: "How many lines of symmetry does a square have?", opts: ["1", "2", "3", "4"], ans: 3 },
    { q: "Solve: -8 + 15", opts: ["-23", "7", "-7", "23"], ans: 1 },
    { q: "Solve: 12 - (-4)", opts: ["8", "16", "-16", "-8"], ans: 1 },
    { q: "If one notebook costs ₹25, what is the cost of 6 notebooks?", opts: ["₹125", "₹150", "₹175", "₹200"], ans: 1 },
    { q: "Write the algebraic expression for 'a number x increased by 7'.", opts: ["7x", "x - 7", "x + 7", "x / 7"], ans: 2 }
  ],
  science: [
    { q: "Name a device used to measure length in a classroom.", opts: ["Ruler / scale", "Thermometer", "Barometer", "Compass"], ans: 0 },
    { q: "Does a shadow form when light is blocked by an opaque object?", opts: ["Yes", "No", "Only at night", "Only underwater"], ans: 0 },
    { q: "What color is a shadow formed on a screen?", opts: ["Bright white", "Dark / black", "Rainbow", "Golden"], ans: 1 },
    { q: "Which pair allows electric current to pass easily?", opts: ["Copper and aluminum", "Rubber and plastic", "Wood and glass", "Paper and wool"], ans: 0 },
    { q: "What does a switch do in an electric circuit?", opts: ["Opens or closes the circuit", "Generates coal", "Measures weight", "Cools wires"], ans: 0 },
    { q: "Name the two poles of a magnet.", opts: ["East and West", "North and South", "Top and Bottom", "Positive and Neutral"], ans: 1 },
    { q: "Do like poles of two magnets attract or repel each other?", opts: ["Attract", "Repel", "Melt", "Cancel gravity"], ans: 1 },
    { q: "Which gas makes up the largest percentage of air on Earth?", opts: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], ans: 2 },
    { q: "Which gas do humans and animals need for breathing?", opts: ["Oxygen", "Nitrogen", "Argon", "Helium"], ans: 0 },
    { q: "What is the process where water vapor cools into water droplets?", opts: ["Condensation", "Evaporation", "Boiling", "Melting"], ans: 0 },
    { q: "What is the process of turning liquid water into water vapor?", opts: ["Evaporation", "Condensation", "Freezing", "Solidification"], ans: 0 },
    { q: "What kind of waste is vegetable peel?", opts: ["Biodegradable", "Non-biodegradable", "Metallic ore", "Radioactive"], ans: 0 },
    { q: "What are the three R's of waste management?", opts: ["Run, Rest, Repeat", "Reduce, Reuse, Recycle", "Read, Write, Recall", "Remove, Refill, Return"], ans: 1 },
    { q: "Which organ pumps blood throughout the human body?", opts: ["Lungs", "Heart", "Kidneys", "Stomach"], ans: 1 },
    { q: "What is the smallest structural and functional unit of life?", opts: ["Atom", "Cell", "Tissue", "Organ"], ans: 1 }
  ],
  sst: [
    { q: "Name a major festival celebrated across different regions of India.", opts: ["Diwali", "Halloween", "Thanksgiving", "Bastille Day"], ans: 0 },
    { q: "What is a government?", opts: ["A system/group that makes laws and runs a region", "A sports club", "A weather forecast", "A bank vault"], ans: 0 },
    { q: "In a democracy, who chooses the leaders?", opts: ["Citizens (voters)", "Hereditary kings only", "Foreign rulers", "Courts only"], ans: 0 },
    { q: "What is a Panchayat?", opts: ["A local self-government institution in rural areas", "A railway station", "A stock exchange", "A space agency"], ans: 0 },
    { q: "Who is the head of a Gram Panchayat?", opts: ["Sarpanch", "Governor", "Mayor", "Chief Justice"], ans: 0 },
    { q: "What is the main occupation of most people in rural India?", opts: ["Agriculture / farming", "Deep-sea mining", "Airline piloting", "Software coding"], ans: 0 },
    { q: "Which is an urban local body in a large city?", opts: ["Municipal Corporation", "Gram Sabha", "Village Well", "Forest Guard"], ans: 0 },
    { q: "What is a map?", opts: ["A flat drawing/representation of Earth or part of it", "A 3D telescope", "A type of soil", "A compass"], ans: 0 },
    { q: "What does blue usually show on a physical map?", opts: ["Water bodies", "Deserts", "High peaks", "Borders only"], ans: 0 },
    { q: "Which planet is closest to the Sun?", opts: ["Venus", "Mercury", "Earth", "Neptune"], ans: 1 },
    { q: "Which planet is known as the 'Red Planet'?", opts: ["Mars", "Jupiter", "Saturn", "Uranus"], ans: 0 },
    { q: "What is Earth's natural satellite?", opts: ["Phobos", "The Moon", "Titan", "Europa"], ans: 1 },
    { q: "What is the rotation of Earth responsible for?", opts: ["Day and night", "Seasons", "Leap years", "Solar flares"], ans: 0 },
    { q: "What is the revolution of Earth around the Sun responsible for?", opts: ["Seasons (with axial tilt)", "Daily tides only", "Day and night", "Earthquakes"], ans: 0 },
    { q: "Which civic habit helps keep public places clean?", opts: ["Not littering and using dustbins", "Throwing waste on roads", "Breaking streetlamps", "Blocking drains"], ans: 0 }
  ],
  english: [
    { q: "Which word is a synonym (similar meaning) of 'happy'?", opts: ["Sad", "Joyful", "Angry", "Tired"], ans: 1 },
    { q: "Which word is a synonym of 'begin'?", opts: ["Finish", "Start", "End", "Stop"], ans: 1 },
    { q: "Choose the negative form of: 'He likes mangoes.'", opts: ["He does not like mangoes.", "He do not likes mangoes.", "He no like mangoes.", "He not likes mangoes."], ans: 0 },
    { q: "Change to a yes/no question: 'They are ready.'", opts: ["Are they ready?", "They are ready?", "Do they ready?", "Is they ready?"], ans: 0 },
    { q: "Punctuate correctly: 'where do you live'", opts: ["Where do you live?", "where do you live.", "Where Do You Live!", "Where, do you live"], ans: 0 },
    { q: "Identify the subject in: 'The gardener waters the plants.'", opts: ["The gardener", "waters", "the plants", "none"], ans: 0 },
    { q: "Fill in the blank: 'I ___ reading a story right now.'", opts: ["am", "is", "are", "were"], ans: 0 },
    { q: "Complete the idiom: 'Once in a blue ___.'", opts: ["moon", "star", "cloud", "river"], ans: 0 },
    { q: "Which word means a place where books are kept to read or borrow?", opts: ["Library", "Bakery", "Garage", "Stadium"], ans: 0 },
    { q: "Choose the correct word: 'Please ___ a letter to your grandmother.'", opts: ["write", "right", "rite", "wright"], ans: 0 },
    { q: "Choose the correct word: 'We could not ___ the bell.'", opts: ["hear", "here", "hair", "hare"], ans: 0 },
    { q: "Identify the tense: 'We visited the museum yesterday.'", opts: ["Simple past tense", "Future continuous", "Present perfect", "Imperative"], ans: 0 },
    { q: "Rearrange into a correct sentence: 'apples / sweet / are / these'.", opts: ["These apples are sweet.", "Apples these are sweet.", "Sweet are these apples.", "Are these apples sweet"], ans: 0 },
    { q: "Fill in the blank: 'Do you have ___ water?'", opts: ["any", "many", "few", "several"], ans: 0 },
    { q: "Which sentence correctly states a hobby?", opts: ["My favorite hobby is reading storybooks.", "Hobby my reading is book.", "Is reading my hobby.", "Storybooks hobby my is."], ans: 0 }
  ],
  computer: [
    { q: "Is RAM volatile (temporary) or non-volatile memory?", opts: ["Volatile (temporary)", "Non-volatile", "Permanent ROM", "Optical disc"], ans: 0 },
    { q: "What does WWW stand for?", opts: ["World Wide Web", "Wide World Works", "Web World Window", "World Web Wire"], ans: 0 },
    { q: "Which option is a web browser?", opts: ["Google Chrome", "MS Excel", "VLC Player", "Paint 3D"], ans: 0 },
    { q: "What is an email used for?", opts: ["Sending and receiving electronic messages", "Printing physical books", "Cutting paper", "Cooling a CPU"], ans: 0 },
    { q: "Which program is used to create text documents?", opts: ["Microsoft Word", "Adobe Audition", "Blender", "Audacity"], ans: 0 },
    { q: "Which program is used to make slide presentations?", opts: ["Microsoft PowerPoint", "Notepad", "Disk Cleanup", "Task Manager"], ans: 0 },
    { q: "What does URL stand for?", opts: ["Uniform Resource Locator", "Universal RAM Link", "User Routing Line", "Unified Record List"], ans: 0 },
    { q: "Should you share your password with strangers online?", opts: ["No", "Yes", "Only on public Wi-Fi", "Whenever asked"], ans: 0 },
    { q: "What is a computer virus?", opts: ["A malicious program designed to harm/disrupt systems", "A biological flu", "A monitor stand", "A keyboard key"], ans: 0 },
    { q: "How many bits make one byte?", opts: ["4", "8", "16", "32"], ans: 1 },
    { q: "Which output device prints text and images on paper?", opts: ["Printer", "Scanner", "Microphone", "Mouse"], ans: 0 },
    { q: "What is the screen that displays output called?", opts: ["Monitor", "Motherboard", "Hard disk", "Router"], ans: 0 },
    { q: "Which key toggles uppercase letters on and off?", opts: ["Caps Lock", "Ctrl", "Esc", "Insert"], ans: 0 },
    { q: "What does Ctrl + Z do?", opts: ["Undoes the last action", "Zooms to 400%", "Shuts down PC", "Opens new tab"], ans: 0 },
    { q: "Which device combines input and output?", opts: ["Touchscreen", "Plain mousepad", "Power cord", "Speaker alone"], ans: 0 }
  ],
  gk: [
    { q: "Which gas do plants take in during photosynthesis?", opts: ["Carbon dioxide", "Oxygen", "Nitrogen", "Neon"], ans: 0 },
    { q: "How many sides does a triangle have?", opts: ["3", "4", "5", "6"], ans: 0 },
    { q: "Which festival is known as the 'festival of lights'?", opts: ["Diwali", "Holi", "Pongal", "Baisakhi"], ans: 0 },
    { q: "Which organ in the human body helps us breathe?", opts: ["Lungs", "Heart", "Liver", "Stomach"], ans: 0 },
    { q: "Which is the smallest country by area in the world?", opts: ["Vatican City", "Monaco", "India", "Brazil"], ans: 0 },
    { q: "Which direction is opposite to East?", opts: ["West", "North", "South", "Northeast"], ans: 0 },
    { q: "How many hours are in a day?", opts: ["12", "24", "36", "48"], ans: 1 },
    { q: "Which is the tallest mountain peak above sea level in the world?", opts: ["Mount Everest", "K2", "Nanda Devi", "Anamudi"], ans: 0 },
    { q: "Which fruit is known as the 'king of fruits' in India?", opts: ["Mango", "Banana", "Apple", "Guava"], ans: 0 },
    { q: "How many months have 30 days in a standard calendar year?", opts: ["2", "4", "6", "7"], ans: 1 },
    { q: "Which is the largest hot desert in the world?", opts: ["Sahara Desert", "Thar Desert", "Gobi Desert", "Kalahari Desert"], ans: 0 },
    { q: "Which sense organ helps us smell?", opts: ["Nose", "Ear", "Eye", "Tongue"], ans: 0 },
    { q: "Which sport is closely associated with Dhyan Chand?", opts: ["Field hockey", "Cricket", "Tennis", "Badminton"], ans: 0 },
    { q: "Which part of a plant usually grows underground?", opts: ["Root", "Leaf", "Flower", "Fruit"], ans: 0 },
    { q: "Which ocean lies to the south of India?", opts: ["Indian Ocean", "Arctic Ocean", "Atlantic Ocean", "Southern Ocean"], ans: 0 }
  ]
};

const SUBJECT_KEYS = SUBJECT_LIST.map(s => s.id);
const CLASS_6_EASY_ALL = Object.fromEntries(
  SUBJECT_KEYS.map(key => [
    key,
    [...CLASS_6_EASY_PART_1[key], ...CLASS_6_EASY_PART_2[key]]
  ])
);

const QUIZ_BANK = {};
function addBank(cls, data) { QUIZ_BANK[cls] = data; }

addBank(1, {
maths: {
easy: [
["What comes after 9?","10","8","11","7"],
["How many sides does a triangle have?","3","4","5","2"],
["2 + 3 = ?","5","4","6","7"],
["Which number is the biggest?","9","5","7","3"],
["5 − 2 = ?","3","2","4","7"],
["How many corners does a square have?","4","3","5","6"],
["Which shape is a ball?","Sphere","Square","Triangle","Cube"],
["Which number comes between 4 and 6?","5","3","7","8"]],
normal: [
["What is 8 + 7?","15","14","16","13"],
["What is 12 − 5?","7","6","8","17"],
["How many tens are in 40?","4","40","10","0"],
["Count in 2s: 2, 4, 6, __","8","7","9","10"],
["Which is the smallest: 14, 9, 21, 17?","9","14","21","17"],
["How many days are in a week?","7","5","6","10"],
["Half of 10 is?","5","2","4","6"],
["What is 3 + 3 + 3?","9","6","8","12"]],
hard: [
["What is 15 × 12?","180","170","150","190"],
["What is the LCM of 4 and 6?","12","24","2","10"],
["Value of 2³ + 3²?","17","13","15","21"],
["What is 25% of 240?","60","48","80","40"],
["Solve: 3x + 5 = 20. x = ?","5","3","7","15"],
["How many degrees are in a straight angle?","180","90","360","270"],
["√144 = ?","12","14","11","13"],
["Which is the next prime number after 31?","37","33","35","39"]]
},
science: {
easy: [
["Which is a living thing?","Dog","Stone","Chair","Pencil"],
["What do plants need to grow?","Water and sunlight","Plastic","Only sand","Toys"],
["Which animal gives us milk?","Cow","Lion","Snake","Eagle"],
["Which body part do we see with?","Eyes","Ears","Nose","Hands"],
["How many legs does a cat have?","4","2","6","8"],
["Which of these is a fruit?","Mango","Potato","Onion","Carrot"],
["Which body part do we smell with?","Nose","Eyes","Hands","Feet"],
["Which season is the hottest?","Summer","Winter","Spring","Autumn"]],
normal: [
["Which animal lives in water?","Fish","Cow","Dog","Hen"],
["Which body part helps us taste?","Tongue","Ear","Eye","Hand"],
["Which part of a plant makes food?","Leaf","Root","Stem","Seed coat"],
["Which is a source of light?","Sun","Moon","Book","Mirror"],
["Which animal gives us wool?","Sheep","Cow","Hen","Dog"],
["Where does a bird live?","Nest","Burrow","Den","Hive"],
["Ice is water in which form?","Solid","Gas","Liquid","Smoke"],
["Which animal eats only plants?","Cow","Lion","Tiger","Wolf"]],
hard: [
["Which gas do plants release in photosynthesis?","Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],
["What is the powerhouse of the cell?","Mitochondria","Nucleus","Ribosome","Vacuole"],
["Which vitamin is made by our skin in sunlight?","Vitamin D","Vitamin C","Vitamin A","Vitamin K"],
["What is the chemical formula of water?","H₂O","CO₂","O₂","NaCl"],
["Which blood cells carry oxygen?","Red blood cells","White blood cells","Platelets","Plasma"],
["Speed is equal to?","Distance ÷ Time","Distance × Time","Time ÷ Distance","Mass ÷ Volume"],
["What is the SI unit of force?","Newton","Joule","Watt","Pascal"],
["Which layer of the Earth is liquid?","Outer core","Crust","Mantle","Inner core"]]
},
sst: {
easy: [
["What colour is at the top of India's flag?","Saffron","Green","White","Blue"],
["Who teaches us in school?","Teacher","Postman","Driver","Cook"],
["Who helps us when we are sick?","Doctor","Farmer","Cobbler","Tailor"],
["Where do we go to study?","School","Hospital","Market","Station"],
["Which is a water vehicle?","Boat","Cycle","Car","Truck"],
["Which of these is a means of air travel?","Aeroplane","Bus","Boat","Train"],
["What is the name of our country?","India","Japan","Nepal","China"],
["Who grows food in fields?","Farmer","Pilot","Judge","Singer"]],
normal: [
["In which direction does the Sun rise?","East","West","North","South"],
["Who delivers our letters?","Postman","Farmer","Potter","Baker"],
["What is the capital of India?","New Delhi","Mumbai","Kolkata","Chennai"],
["Which festival is called the festival of lights?","Diwali","Holi","Eid","Christmas"],
["Which direction is opposite to North?","South","East","West","Up"],
["Which bird is India's national bird?","Peacock","Crow","Sparrow","Hen"],
["A map helps us to find?","Places","Songs","Tastes","Smells"],
["How many colours are in the Indian flag (not counting the wheel)?","3","2","4","5"]],
hard: [
["Who was the first President of India?","Dr. Rajendra Prasad","Mahatma Gandhi","Jawaharlal Nehru","Sardar Patel"],
["The Indian Constitution came into force in?","1950","1947","1935","1960"],
["Which is the longest river in India?","Ganga","Yamuna","Godavari","Narmada"],
["The Tropic of Cancer passes through which state?","Madhya Pradesh","Kerala","Punjab","Assam"],
["Who built the Taj Mahal?","Shah Jahan","Akbar","Babur","Aurangzeb"],
["The Battle of Plassey was fought in?","1757","1857","1526","1761"],
["Who wrote 'Jana Gana Mana'?","Rabindranath Tagore","Bankim Chandra Chatterjee","Muhammad Iqbal","Sarojini Naidu"],
["Which is the largest Indian state by area?","Rajasthan","Maharashtra","Madhya Pradesh","Uttar Pradesh"]]
},
english: {
easy: [
["Which letter is a vowel?","A","B","C","D"],
["What is the opposite of 'big'?","Small","Tall","Long","Wide"],
["Which word starts with 'B'?","Ball","Cat","Dog","Fan"],
["What is the plural of 'cat'?","Cats","Cates","Catz","Catt"],
["Fill in the blank: I ___ a boy.","am","is","are","be"],
["Which word is a colour?","Red","Run","Eat","Jump"],
["Which word rhymes with 'cat'?","Hat","Dog","Sun","Pen"],
["With which letter does 'apple' begin?","A","B","P","E"]],
normal: [
["Choose the correct word: She ___ a girl.","is","am","are","were"],
["What is the plural of 'box'?","Boxes","Boxs","Boxen","Boxies"],
["What is the opposite of 'hot'?","Cold","Warm","Sunny","Dry"],
["Which word is a naming word (noun)?","Table","Run","Quickly","Blue"],
["Which word is an action word (verb)?","Jump","Tree","Red","Happy"],
["Fill in the blank: He ___ milk.","drinks","drink","drinking","drunken"],
["Which word has exactly 3 letters?","Sun","Table","Apple","Chair"],
["Which sentence is correct?","I have a pen.","I has a pen.","Me have pen.","I haves a pen."]],
hard: [
["Find the adjective: The tall boy ran fast.","tall","boy","ran","fast"],
["What is the past tense of 'write'?","wrote","writed","written","writes"],
["What is the plural of 'mouse'?","Mice","Mouses","Mices","Mousen"],
["Words with opposite meanings are called?","Antonyms","Synonyms","Homophones","Prefixes"],
["Which word is a conjunction?","but","quickly","table","under"],
["Which word means the same as 'happy'?","Glad","Sad","Angry","Tired"],
["'Their' and 'there' are examples of?","Homophones","Antonyms","Synonyms","Prefixes"],
["Which is an abstract noun?","Honesty","Table","Girl","River"]]
},
computer: {
easy: [
["Which device do we use to type?","Keyboard","Mouse","Monitor","Speaker"],
["Which part is the screen of a computer?","Monitor","Mouse","CPU","Printer"],
["Which device do we click with?","Mouse","Keyboard","Printer","Scanner"],
["Which device plays sound from a computer?","Speaker","Mouse","Monitor","Scanner"],
["Is a computer a machine?","Yes","No","Only on Sundays","It is an animal"],
["Which of these is NOT a part of a computer?","Spoon","Mouse","Keyboard","Monitor"],
["Which computer part looks like a TV screen?","Monitor","Mouse","Keyboard","CPU"],
["Which button do we press to switch on a computer?","Power button","Volume button","Cut button","Fold button"]],
normal: [
["Which device prints on paper?","Printer","Monitor","Mouse","Speaker"],
["The CPU is called the ___ of the computer.","Brain","Leg","Hand","Eye"],
["Which one is an input device?","Keyboard","Monitor","Printer","Speaker"],
["Which one is an output device?","Monitor","Mouse","Keyboard","Microphone"],
["Which key makes a space between words?","Spacebar","Enter","Shift","Tab"],
["Which program is used to draw pictures?","MS Paint","Calculator","Clock","Notepad"],
["What do we call a small picture on the desktop that opens a program?","Icon","Cursor","Key","Port"],
["Which device moves the pointer on the screen?","Mouse","Speaker","Printer","Monitor"]],
hard: [
["What does CPU stand for?","Central Processing Unit","Computer Personal Unit","Central Program Utility","Core Power Unit"],
["What does RAM stand for?","Random Access Memory","Read Access Memory","Run Active Memory","Rapid Allotted Memory"],
["Which of these is an operating system?","Windows","Chrome","Word","Paint"],
["1 byte is equal to how many bits?","8","4","16","2"],
["Which shortcut copies selected text?","Ctrl + C","Ctrl + V","Ctrl + X","Ctrl + Z"],
["The binary number system has which base?","2","8","10","16"],
["Which of these is a programming language?","Python","Windows","Excel","Paint"],
["What does URL stand for?","Uniform Resource Locator","Universal Real Link","Unique Resource Line","Uniform Route Locator"]]
},
gk: {
easy: [
["Which is the national bird of India?","Peacock","Sparrow","Parrot","Crow"],
["How many days are there in a week?","7","5","6","8"],
["Which animal is called the king of the jungle?","Lion","Deer","Fox","Rabbit"],
["Which colour do you get by mixing yellow and blue?","Green","Red","Purple","Orange"],
["Which fruit is yellow and long?","Banana","Apple","Grapes","Orange"],
["How many months are there in a year?","12","10","11","7"],
["What is the national flower of India?","Lotus","Rose","Marigold","Jasmine"],
["Which animal has a long trunk?","Elephant","Horse","Dog","Camel"]],
normal: [
["What is the national animal of India?","Tiger","Lion","Elephant","Leopard"],
["Which planet do we live on?","Earth","Mars","Venus","Jupiter"],
["How many colours are there in a rainbow?","7","5","6","9"],
["Which is the tallest animal?","Giraffe","Elephant","Horse","Camel"],
["Which is the largest animal on Earth?","Blue whale","Elephant","Shark","Giraffe"],
["Which festival is celebrated by throwing colours?","Holi","Diwali","Christmas","Eid"],
["How many letters are there in the English alphabet?","26","24","28","25"],
["Which fruit is called the king of fruits?","Mango","Apple","Banana","Grapes"]],
hard: [
["Who invented the telephone?","Alexander Graham Bell","Thomas Edison","Isaac Newton","Marconi"],
["Which is the smallest continent?","Australia","Europe","Antarctica","South America"],
["Who was the first man to walk on the Moon?","Neil Armstrong","Yuri Gagarin","Buzz Aldrin","Rakesh Sharma"],
["Malala Yousafzai shared the 2014 Nobel Peace Prize with?","Kailash Satyarthi","Mother Teresa","Amartya Sen","A.P.J. Abdul Kalam"],
["What is the capital of Australia?","Canberra","Sydney","Melbourne","Perth"],
["Who is known as the 'Missile Man of India'?","Dr. A.P.J. Abdul Kalam","Vikram Sarabhai","C.V. Raman","Homi Bhabha"],
["Which element has the symbol 'Au'?","Gold","Silver","Argon","Aluminium"],
["Which is the largest planet in our solar system?","Jupiter","Saturn","Neptune","Earth"]]
}
});

addBank(2, {
maths: {
easy: [
["What is 14 + 5?","19","18","20","9"],
["What is 20 − 8?","12","11","13","28"],
["How many sides does a rectangle have?","4","3","5","6"],
["What comes next: 5, 10, 15, __?","20","25","18","30"],
["What is 3 × 2?","6","5","8","9"],
["Which is greater: 45 or 54?","54","45","Both equal","Cannot say"],
["How many minutes are there in 1 hour?","60","30","100","24"],
["What is half of 18?","9","8","6","10"]],
normal: [
["What is 36 + 27?","63","53","62","73"],
["What is 81 − 45?","36","46","34","126"],
["What is 6 × 4?","24","20","28","10"],
["What is the place value of 6 in 462?","60","6","600","66"],
["Which is the 3rd month of the year?","March","February","April","January"],
["What is 20 ÷ 5?","4","5","15","25"],
["What is the shape of a coin's face?","Circle","Square","Triangle","Rectangle"],
["How many paise make ₹1?","100","10","50","1000"]],
hard: [
["What is 125 + 349 + 26?","500","490","510","480"],
["What is 12 × 12?","144","124","132","154"],
["Find x: x + 17 = 40","23","57","27","13"],
["What is 1/2 + 1/4?","3/4","2/6","1/6","2/8"],
["How many seconds are there in 3 minutes?","180","120","360","300"],
["What is the perimeter of a square with side 7 cm?","28 cm","14 cm","49 cm","21 cm"],
["What is the Roman numeral for 49?","XLIX","XXXXIX","IL","LXIX"],
["What is 0.5 + 0.25?","0.75","0.30","0.55","0.80"]]
},
science: {
easy: [
["Which of these is a source of water?","River","Table","Chalk","Book"],
["Which animal lays eggs?","Hen","Cow","Dog","Goat"],
["Which body part helps us hear?","Ears","Eyes","Nose","Tongue"],
["Plants make food in their?","Leaves","Roots","Bark","Soil"],
["Which is a pet animal?","Dog","Tiger","Lion","Wolf"],
["We get honey from?","Bees","Ants","Flies","Spiders"],
["Which of these is a solid?","Stone","Water","Air","Milk"],
["What do we breathe in?","Air","Smoke","Water","Sand"]],
normal: [
["Which animal eats meat?","Lion","Cow","Goat","Deer"],
["Which of these floats on water?","Wood","Stone","Iron nail","Coin"],
["Which organ pumps blood?","Heart","Brain","Lungs","Stomach"],
["Which of these is a liquid?","Milk","Brick","Air","Wood"],
["What is a baby cow called?","Calf","Kitten","Cub","Lamb"],
["Which season brings most of India's rain?","Monsoon","Winter","Spring","Autumn"],
["Which gas do we need to breathe?","Oxygen","Carbon dioxide","Helium","Neon"],
["Which material is used to make windows?","Glass","Cotton","Rubber","Paper"]],
hard: [
["What is the change of water into vapour called?","Evaporation","Condensation","Freezing","Melting"],
["Which organ filters blood to make urine?","Kidney","Liver","Heart","Lungs"],
["Which gas is used in fire extinguishers?","Carbon dioxide","Oxygen","Hydrogen","Nitrogen"],
["What is the chemical symbol of oxygen?","O","Ox","Oy","On"],
["Which planet is called the Red Planet?","Mars","Venus","Jupiter","Mercury"],
["What is the unit of electric current?","Ampere","Volt","Ohm","Watt"],
["On which part of the eye is the image formed?","Retina","Cornea","Iris","Pupil"],
["Which is the hardest natural substance?","Diamond","Iron","Gold","Quartz"]]
},
sst: {
easy: [
["Who is a member of a family?","Mother","Postman","Doctor","Teacher"],
["Who keeps our roads clean?","Sweeper","Pilot","Tailor","Judge"],
["Where do we buy vegetables?","Market","School","Hospital","Library"],
["Which is a festival of India?","Diwali","Halloween","Easter","Thanksgiving"],
["Where do we borrow books?","Library","Bank","Post office","Temple"],
["Which vehicle runs on rails?","Train","Bus","Car","Bicycle"],
["Who protects our country at the borders?","Soldier","Doctor","Tailor","Baker"],
["Which of these is a place of worship?","Temple","Cinema","Zoo","Stadium"]],
normal: [
["What are the four main directions?","North, South, East, West","Up, Down, Left, Right","Red, Blue, Green, Yellow","Hot, Cold, Wet, Dry"],
["Who makes laws for our country?","Parliament","Doctors","Farmers","Shopkeepers"],
["What is the national capital of India?","New Delhi","Patna","Lucknow","Jaipur"],
["What is the Indian national flag popularly called?","Tiranga","Bhagwa","Ensign","Chakra"],
["Who is the head of a school?","Principal","Minister","Collector","Mayor"],
["Which of these is an occupation?","Farmer","Hungry","Tall","Happy"],
["A compass is used to find?","Directions","Time","Weight","Speed"],
["Which is the fastest means of communication?","Mobile phone","Postcard","Messenger on foot","Newspaper"]],
hard: [
["Who is called the 'Father of the Nation'?","Mahatma Gandhi","Jawaharlal Nehru","Subhas Chandra Bose","B.R. Ambedkar"],
["Who was the first Prime Minister of India?","Jawaharlal Nehru","Lal Bahadur Shastri","Sardar Patel","Indira Gandhi"],
["Which is the longest river of India?","Ganga","Krishna","Kaveri","Tapti"],
["In which city is the Taj Mahal?","Agra","Delhi","Jaipur","Lucknow"],
["Which state is called the 'Land of Five Rivers'?","Punjab","Haryana","Bihar","Gujarat"],
["Who chaired the Drafting Committee of the Indian Constitution?","Dr. B.R. Ambedkar","Rajendra Prasad","Jawaharlal Nehru","Sardar Patel"],
["In which city is the Red Fort?","Delhi","Agra","Mumbai","Kolkata"],
["Which is the smallest Indian state by area?","Goa","Sikkim","Tripura","Kerala"]]
},
english: {
easy: [
["What is the opposite of 'up'?","Down","Over","High","Top"],
["What is the plural of 'book'?","Books","Bookes","Bookies","Bookz"],
["Which word is a noun?","Pen","Run","Fast","Happy"],
["Choose the correct word: I ___ playing.","am","is","are","be"],
["Which word rhymes with 'cake'?","Lake","Cat","Pen","Dog"],
["Which word is a verb?","Eat","Chair","Soft","Blue"],
["Fill in the blank: She has ___ umbrella.","an","a","many","any"],
["Which is a capital letter?","B","b","c","d"]],
normal: [
["What is the past tense of 'eat'?","ate","eated","eaten","eats"],
["What is the plural of 'woman'?","Women","Womans","Womens","Womanes"],
["Find the adjective: The big dog barked.","big","dog","barked","The"],
["Choose the correct word: They ___ my friends.","are","is","am","was"],
["A word that replaces a noun is called a?","Pronoun","Verb","Adjective","Adverb"],
["What is the opposite of 'early'?","Late","Soon","Fast","Quick"],
["Which one is a complete sentence?","The sun is bright.","Bright sun the","Sun bright is the","Is bright"],
["Which sign ends a question?","?","!",".",","]],
hard: [
["Choose the correct word: Neither of the boys ___ present.","was","were","are","been"],
["Which word means the same as 'big'?","Huge","Tiny","Short","Thin"],
["What is the past participle of 'break'?","broken","broke","breaked","breaking"],
["Find the adverb: She sings sweetly.","sweetly","She","sings","none"],
["Which is the correct spelling?","Receive","Recieve","Receeve","Riceive"],
["A group of lions is called a?","Pride","Pack","Herd","Flock"],
["Choose the correct word: He is taller ___ me.","than","then","that","thin"],
["What is the opposite of 'generous'?","Selfish","Kind","Brave","Rich"]]
},
computer: {
easy: [
["Which part shows pictures and text?","Monitor","Mouse","Speaker","Keyboard"],
["We type letters using the?","Keyboard","Printer","Scanner","Monitor"],
["Which device lets us listen to songs on a computer?","Speaker","Mouse","Printer","Keyboard"],
["Which button turns on the computer?","Power button","Escape key","Shift key","Tab key"],
["What gives a computer the power to work?","Electricity","Water","Wind","Sand"],
["Which device is used for printing?","Printer","Mouse","Monitor","Speaker"],
["Which of these is a computer?","Laptop","Spoon","Pencil","Chair"],
["MS Paint is used for?","Drawing","Cooking","Running","Singing"]],
normal: [
["Which is an input device?","Mouse","Monitor","Printer","Speaker"],
["Which is an output device?","Printer","Keyboard","Mouse","Scanner"],
["Which key deletes letters to the left?","Backspace","Enter","Shift","Alt"],
["Where is data stored permanently?","Hard disk","Mouse","Monitor","Speaker"],
["Which is a storage device?","Pen drive","Mouse","Monitor","Printer"],
["What is the 'brain' of a computer?","CPU","Monitor","Mouse","Keyboard"],
["Which key starts a new line?","Enter","Space","Alt","Esc"],
["Which software is used to type documents?","MS Word","MS Paint","Calculator","Media Player"]],
hard: [
["What is the full form of RAM?","Random Access Memory","Read Only Memory","Run Any Memory","Rapid Access Machine"],
["Which of these is a web browser?","Chrome","Windows","Word","Paint"],
["A collection of related files is kept in a?","Folder","Icon","Cursor","Pixel"],
["Which shortcut pastes text?","Ctrl + V","Ctrl + C","Ctrl + X","Ctrl + P"],
["The Internet is used for?","Connecting computers worldwide","Cutting paper","Cooking","Painting walls"],
["Which of these is a programming language?","Python","Chrome","Word","Mouse"],
["'Bit' stands for?","Binary digit","Big item","Basic input","Byte it"],
["What is Wi-Fi?","Wireless internet technology","A cable","A key","A folder"]]
},
gk: {
easy: [
["What colour is the sky on a clear day?","Blue","Green","Red","Black"],
["Which animal says 'moo'?","Cow","Dog","Cat","Duck"],
["Which is the first month of the year?","January","March","December","June"],
["How many wheels does a bicycle have?","2","3","4","1"],
["What is the capital of India?","New Delhi","Mumbai","Pune","Agra"],
["How many hours are there in one day?","24","12","60","48"],
["Which sense organ helps us taste?","Tongue","Nose","Ear","Eye"],
["Which fruit keeps the doctor away, as the saying goes?","Apple","Banana","Papaya","Lemon"]],
normal: [
["Which planet is nearest to the Sun?","Mercury","Venus","Earth","Mars"],
["Which is the largest land animal?","Elephant","Giraffe","Rhinoceros","Horse"],
["How many continents are there?","7","5","6","8"],
["Which is the national tree of India?","Banyan","Mango","Neem","Peepal"],
["Which sport is played with a bat, a ball and 11 players a side?","Cricket","Hockey","Tennis","Badminton"],
["How many sides does a hexagon have?","6","5","8","7"],
["Which day comes after Friday?","Saturday","Thursday","Sunday","Monday"],
["Which animal is called the 'Ship of the Desert'?","Camel","Horse","Donkey","Elephant"]],
hard: [
["Who is said to have discovered gravity after seeing an apple fall?","Isaac Newton","Albert Einstein","Galileo","Thomas Edison"],
["Which is the largest hot desert in the world?","Sahara","Thar","Gobi","Kalahari"],
["What is the currency of Japan?","Yen","Won","Dollar","Rupee"],
["Who was the first woman Prime Minister of India?","Indira Gandhi","Sarojini Naidu","Pratibha Patil","Sonia Gandhi"],
["Which country is called the 'Land of the Rising Sun'?","Japan","China","India","South Korea"],
["Who painted the Mona Lisa?","Leonardo da Vinci","Pablo Picasso","Vincent van Gogh","Michelangelo"],
["Which is the longest bone in the human body?","Femur","Skull","Rib","Humerus"],
["Which Indian city is called the 'Pink City'?","Jaipur","Jodhpur","Udaipur","Agra"]]
}
});

addBank(3, {
maths: {
easy: [
["What is 7 × 8?","56","54","49","63"],
["What is 250 + 130?","380","370","390","360"],
["How many sides does a hexagon have?","6","5","7","8"],
["What is 100 − 37?","63","73","67","53"],
["Which is the smallest: 456, 465, 546, 564?","456","465","546","564"],
["How many centimetres are in 1 metre?","100","10","1000","50"],
["What is 36 ÷ 6?","6","5","7","9"],
["What is the Roman numeral for 10?","X","V","L","I"]],
normal: [
["What is 48 × 5?","240","200","250","245"],
["What is 7/10 − 3/10?","4/10","10/10","4/20","3/10"],
["A rectangle is 9 cm long and 4 cm wide. What is its perimeter?","26 cm","36 cm","13 cm","22 cm"],
["How many grams are in 2 kg?","2000 g","200 g","20 g","20000 g"],
["What is 1000 − 468?","532","632","542","568"],
["What time is it 30 minutes after 4:45?","5:15","5:30","4:75","5:45"],
["Which is an even number?","268","143","577","991"],
["What is 9 × 9?","81","72","99","90"]],
hard: [
["What is the value of 15² ?","225","215","150","235"],
["Find the HCF of 36 and 48.","12","6","24","4"],
["What is 3/4 of 120?","90","80","60","100"],
["Solve: 5x − 7 = 18. x = ?","5","3","4","6"],
["What is the area of a triangle with base 10 cm and height 6 cm?","30 sq cm","60 sq cm","16 sq cm","20 sq cm"],
["What is −9 + 14?","5","−5","23","−23"],
["What is the sum of angles in a triangle?","180°","90°","360°","270°"],
["Simplify: 2.5 × 4 + 0.5","10.5","10","11","9.5"]]
},
science: {
easy: [
["Which part of the plant takes in water from the soil?","Roots","Leaves","Flowers","Fruit"],
["Which animal is a bird?","Parrot","Bat","Frog","Cow"],
["Which gas do plants take in from air?","Carbon dioxide","Oxygen","Hydrogen","Helium"],
["Which sense organ helps us see?","Eyes","Ears","Skin","Nose"],
["Which of these is a natural source of light?","Sun","Candle","Bulb","Torch"],
["Which material is attracted by a magnet?","Iron","Plastic","Wood","Paper"],
["How many legs does an insect have?","6","4","8","10"],
["Which animal is a mammal?","Whale","Shark","Crocodile","Octopus"]],
normal: [
["Which part of a flower becomes the fruit?","Ovary","Petal","Sepal","Stem"],
["Which organ helps us breathe?","Lungs","Heart","Kidney","Liver"],
["What do we call animals that eat both plants and animals?","Omnivores","Herbivores","Carnivores","Decomposers"],
["Which is a good conductor of electricity?","Copper","Rubber","Plastic","Wood"],
["What is the main source of heat and light for Earth?","Sun","Moon","Stars","Fire"],
["Which organ of the body is used for thinking?","Brain","Stomach","Heart","Lung"],
["Water becomes ice at what temperature?","0 °C","100 °C","10 °C","−10 °C only"],
["Which nutrient gives us energy quickly?","Carbohydrates","Water","Fibre","Minerals"]],
hard: [
["Which organelle contains the genetic material of a cell?","Nucleus","Ribosome","Cell wall","Vacuole"],
["Which gas makes up about 78% of air?","Nitrogen","Oxygen","Carbon dioxide","Argon"],
["What is the SI unit of mass?","Kilogram","Gram","Newton","Litre"],
["The process of making food by plants is called?","Photosynthesis","Respiration","Transpiration","Digestion"],
["Which is the hardest part of the human body?","Tooth enamel","Skull","Femur","Rib"],
["Which type of energy does a moving car have?","Kinetic energy","Potential energy","Chemical only","Sound energy"],
["Which lens is used to correct short-sightedness?","Concave lens","Convex lens","Plane mirror","Prism"],
["What is the pH of pure water?","7","0","14","1"]]
},
sst: {
easy: [
["Which is the national capital of India?","New Delhi","Mumbai","Kolkata","Chennai"],
["Who leads a village panchayat?","Sarpanch","Mayor","Governor","Collector"],
["Which is the largest ocean?","Pacific Ocean","Indian Ocean","Atlantic Ocean","Arctic Ocean"],
["Which direction does the Sun set in?","West","East","North","South"],
["Which of these is a rural occupation?","Farming","Software coding","Air hostess","Banking"],
["What do we call the people who live in our neighbourhood?","Neighbours","Strangers","Guests","Tourists"],
["Which is an important river of North India?","Ganga","Kaveri","Periyar","Pennar"],
["Which colour is the middle band of the Indian flag?","White","Green","Saffron","Blue"]],
normal: [
["Which is the highest mountain range in the world?","Himalayas","Aravallis","Western Ghats","Vindhyas"],
["Which one is a means of mass communication?","Television","Letter","Diary","Slate"],
["What is the Earth's shape?","Nearly spherical","Flat","Cube","Cone"],
["Who is the Head of the State in India?","The President","The Mayor","The Sarpanch","The Collector"],
["Which is the national animal of India?","Bengal tiger","Lion","Elephant","Leopard"],
["Which crop is grown mainly in water-filled fields?","Rice","Wheat","Cotton","Gram"],
["What is the line that divides Earth into northern and southern halves?","Equator","Prime Meridian","Tropic of Cancer","Arctic Circle"],
["Which state is the largest producer of tea in India?","Assam","Punjab","Rajasthan","Goa"]],
hard: [
["Who was the founder of the Maurya Empire?","Chandragupta Maurya","Ashoka","Bindusara","Harsha"],
["Which movement did Gandhiji start in 1930 with the Dandi March?","Salt Satyagraha","Quit India Movement","Non-Cooperation Movement","Swadeshi Movement"],
["What is the capital of Bihar?","Patna","Gaya","Ranchi","Bhopal"],
["Which Mughal emperor built the Red Fort?","Shah Jahan","Akbar","Humayun","Jahangir"],
["The 'Chipko Movement' was started to save?","Trees","Rivers","Animals","Mountains"],
["Which Indian state has the longest coastline?","Gujarat","Kerala","Odisha","Tamil Nadu"],
["Which line is at 0° longitude?","Prime Meridian","Equator","Tropic of Capricorn","International Date Line"],
["Who was the last Viceroy of British India?","Lord Mountbatten","Lord Curzon","Lord Dalhousie","Lord Canning"]]
},
english: {
easy: [
["Choose the correct word: The cat ___ on the mat.","sat","sit","sitting","sats"],
["What is the plural of 'leaf'?","Leaves","Leafs","Leafes","Leavs"],
["Which word is an verb?","Dance","Chair","Green","Soft"],
["What is the opposite of 'rich'?","Poor","Wealthy","Happy","Tall"],
["Which word rhymes with 'night'?","Light","Nest","Name","Nine"],
["Which word is a proper noun?","Delhi","city","river","boy"],
["Which punctuation mark ends a statement?","Full stop","Comma","Question mark","Hyphen"],
["Fill in the blank: ___ apple a day keeps the doctor away.","An","A","The only","Many"]],
normal: [
["What is the past tense of 'swim'?","swam","swimmed","swum","swimming"],
["Find the adverb: He ran quickly.","quickly","He","ran","none"],
["Choose the correct preposition: The bird sat ___ the branch.","on","in","at","by"],
["Which sentence is in the future tense?","I will go to school.","I went to school.","I go to school.","I have gone to school."],
["What is a synonym of 'begin'?","Start","End","Stop","Pause"],
["What is the plural of 'wolf'?","Wolves","Wolfs","Wolfes","Wolvs"],
["Which word is an adjective?","Beautiful","Beauty","Beautify","Beautifully"],
["Pick the correct spelling:","Beautiful","Beutiful","Beautifull","Beatiful"]],
hard: [
["Choose the correct word: Each of the girls ___ a prize.","got","get","were getting","have get"],
["What is the opposite of 'ancient'?","Modern","Old","Historic","Antique"],
["What type of sentence is: 'What a lovely day!'?","Exclamatory","Interrogative","Imperative","Declarative"],
["Which is the correct passive form of 'She wrote a letter'?","A letter was written by her.","A letter is written by her.","A letter wrote her.","A letter has write by her."],
["What does the idiom 'a piece of cake' mean?","Very easy","Very sweet","Very costly","Very small"],
["What is the collective noun for a group of fish?","School","Herd","Flock","Pack"],
["Which word has a silent 'k'?","Knife","Kite","Kitchen","Kangaroo"],
["Identify the conjunction: 'He was tired, yet he kept working.'","yet","He","tired","working"]]
},
computer: {
easy: [
["Which device is used to type?","Keyboard","Monitor","Speaker","Printer"],
["Which is an output device?","Monitor","Mouse","Keyboard","Scanner"],
["Which key is used to make a capital letter (with a letter key)?","Shift","Tab","Delete","Esc"],
["What does a printer produce?","Printouts on paper","Sound","Electricity","Heat only"],
["What is MS Paint used for?","Drawing","Calculating","Browsing","Gaming only"],
["Which one is the main brain of the computer?","CPU","Mouse","Speaker","Monitor"],
["Which device is used to scan documents?","Scanner","Speaker","Mouse","Printer"],
["Which key is used to delete a character on the right?","Delete","Backspace","Enter","Shift"]],
normal: [
["Which software is used to make presentations?","MS PowerPoint","MS Paint","Notepad","Calculator"],
["Which of these is a storage device?","Pen drive","Printer","Mouse","Webcam"],
["Which key combination undoes the last action?","Ctrl + Z","Ctrl + A","Ctrl + P","Ctrl + N"],
["What is the Internet?","A global network of computers","A type of printer","A game","A keyboard shortcut"],
["Which of these is a web browser?","Google Chrome","MS Word","VLC","Paint"],
["What is a file extension for a Word document?",".docx",".mp3",".jpg",".exe"],
["Which is the operating system by Microsoft?","Windows","Linux","Android","macOS"],
["What do we call a computer's physical parts?","Hardware","Software","Malware","Freeware"]],
hard: [
["What does ROM stand for?","Read Only Memory","Random Only Memory","Run Offline Mode","Read Output Memory"],
["Which is the smallest unit of data?","Bit","Byte","Kilobyte","Megabyte"],
["Which one is a high-level programming language?","Python","Binary","Assembly","Machine code"],
["How many bytes are there in 1 kilobyte (commonly)?","1024","1000 only","512","2048"],
["What does HTML stand for?","HyperText Markup Language","High Text Machine Language","HyperTool Making Language","Home Text Markup Level"],
["Which device connects computers to the Internet?","Modem","Scanner","Webcam","Joystick"],
["Which shortcut is used to select all?","Ctrl + A","Ctrl + S","Ctrl + Q","Ctrl + L"],
["What is a computer virus?","A harmful program","A hardware part","A keyboard","A type of monitor"]]
},
gk: {
easy: [
["Which is the largest planet in our solar system?","Jupiter","Earth","Mars","Venus"],
["Which is the national flower of India?","Lotus","Rose","Sunflower","Jasmine"],
["Which animal is known as the king of the jungle?","Lion","Tiger","Elephant","Bear"],
["How many days are there in a leap year?","366","365","364","360"],
["Which is the fastest land animal?","Cheetah","Lion","Horse","Deer"],
["Which gas do we need to breathe in?","Oxygen","Hydrogen","Carbon dioxide","Helium"],
["Which festival is called the festival of lights?","Diwali","Holi","Lohri","Onam"],
["Which colour is formed by mixing red and white?","Pink","Purple","Brown","Green"]],
normal: [
["Who is known as the Father of the Nation in India?","Mahatma Gandhi","Jawaharlal Nehru","Sardar Patel","Bhagat Singh"],
["Which is the longest river in India?","Ganga","Yamuna","Godavari","Krishna"],
["On which date is Independence Day celebrated in India?","15 August","26 January","2 October","14 November"],
["Which is the smallest planet in our solar system?","Mercury","Mars","Pluto","Venus"],
["How many players are there in a football team on the field?","11","9","10","12"],
["Which is the largest continent?","Asia","Africa","Europe","Australia"],
["Which bird is known for its ability to mimic human speech?","Parrot","Crow","Eagle","Owl"],
["What is the capital of France?","Paris","London","Rome","Berlin"]],
hard: [
["Who discovered penicillin?","Alexander Fleming","Louis Pasteur","Robert Koch","Edward Jenner"],
["Which is the capital of Canada?","Ottawa","Toronto","Vancouver","Montreal"],
["Who was the first Indian woman to go to space?","Kalpana Chawla","Sunita Williams","Sarojini Naidu","Indira Gandhi"],
["Which planet is known as the 'Morning Star'?","Venus","Mercury","Mars","Saturn"],
["Which is the largest mammal?","Blue whale","African elephant","Giraffe","Hippopotamus"],
["Which gas is most abundant in the Earth's atmosphere?","Nitrogen","Oxygen","Argon","Carbon dioxide"],
["Who wrote the epic 'Ramayana'?","Valmiki","Vyasa","Kalidasa","Tulsidas"],
["In which year did India win its first Cricket World Cup?","1983","1975","1992","2011"]]
}
});

addBank(4, {
maths: {
easy: [
["What is 8 × 9?","72","64","81","63"],
["What is 500 + 275?","775","765","785","675"],
["What is 144 ÷ 12?","12","11","14","10"],
["How many sides does an octagon have?","8","6","7","10"],
["What is the place value of 5 in 3,584?","500","50","5,000","5"],
["Which is the largest: 3,456 / 3,465 / 3,546 / 3,564?","3,564","3,456","3,465","3,546"],
["How many millilitres are in 1 litre?","1000","100","10","10000"],
["What is 1/2 of 64?","32","36","30","34"]],
normal: [
["What is 234 × 6?","1,404","1,304","1,424","1,204"],
["What is 3/5 + 1/5?","4/5","4/10","2/5","3/10"],
["What is the area of a rectangle 12 cm × 7 cm?","84 sq cm","38 sq cm","19 sq cm","96 sq cm"],
["What is 5,000 − 2,345?","2,655","2,755","2,645","3,655"],
["How many days are there in 5 weeks?","35","30","40","25"],
["What is 0.6 + 0.7?","1.3","1.2","13","0.13"],
["What is the Roman numeral for 90?","XC","LXL","IXC","CX"],
["Round 4,678 to the nearest hundred.","4,700","4,600","4,680","5,000"]],
hard: [
["What is the value of 2⁵?","32","10","25","64"],
["Find the LCM of 12 and 18.","36","6","72","54"],
["What is 15% of 400?","60","40","75","45"],
["Solve: 4(x − 3) = 20. x = ?","8","2","5","17"],
["What is the circumference of a circle of radius 7 cm (π = 22/7)?","44 cm","22 cm","154 cm","49 cm"],
["What is −12 × −3?","36","−36","−15","15"],
["What is the next number in the pattern 2, 6, 18, 54, __?","162","108","148","72"],
["The mean of 4, 8, 12, 16 is?","10","8","12","40"]]
},
science: {
easy: [
["Which organ pumps blood in our body?","Heart","Lungs","Brain","Stomach"],
["Which of these is a herbivore?","Cow","Lion","Tiger","Eagle"],
["Which is the natural satellite of Earth?","Moon","Sun","Mars","Venus"],
["Which state of matter has a fixed shape?","Solid","Liquid","Gas","Plasma only"],
["Which part of a plant carries water to the leaves?","Stem","Flower","Fruit","Seed"],
["Which gas do we exhale?","Carbon dioxide","Oxygen","Hydrogen","Helium"],
["Which is a magnetic material?","Iron","Wood","Glass","Paper"],
["What is the process by which water vapour becomes liquid?","Condensation","Evaporation","Melting","Freezing"]],
normal: [
["Which part of a digestive system absorbs most nutrients?","Small intestine","Mouth","Food pipe","Large intestine"],
["How many bones does an adult human body have?","206","106","306","250"],
["Which layer of the atmosphere do we live in?","Troposphere","Stratosphere","Mesosphere","Thermosphere"],
["Which type of rock is formed from cooled lava?","Igneous","Sedimentary","Metamorphic","Fossil"],
["Which instrument measures temperature?","Thermometer","Barometer","Speedometer","Odometer"],
["Which pollinates flowers?","Bees","Worms","Snakes","Fish"],
["What is the force that pulls objects towards the Earth?","Gravity","Friction","Magnetism","Tension"],
["Which vitamin is found in citrus fruits?","Vitamin C","Vitamin A","Vitamin D","Vitamin K"]],
hard: [
["What is the chemical formula of common salt?","NaCl","KCl","CaCO₃","NaOH"],
["Which part of the cell controls all its activities?","Nucleus","Cell wall","Vacuole","Cytoplasm"],
["Which is the lightest gas?","Hydrogen","Helium","Oxygen","Nitrogen"],
["What is the unit of work or energy?","Joule","Newton","Watt","Pascal"],
["Which blood group is called the universal donor?","O negative","AB positive","A positive","B negative"],
["Sound cannot travel through?","Vacuum","Water","Steel","Air"],
["Which acid is present in lemon?","Citric acid","Acetic acid","Lactic acid","Tartaric acid"],
["Which scientist proposed the three laws of motion?","Isaac Newton","Galileo Galilei","Albert Einstein","Johannes Kepler"]]
},
sst: {
easy: [
["Which is the largest state of India by area?","Rajasthan","Goa","Kerala","Punjab"],
["Who is the Head of a state in India?","Governor","Mayor","Sarpanch","Collector"],
["Which ocean lies to the south of India?","Indian Ocean","Pacific Ocean","Atlantic Ocean","Arctic Ocean"],
["Which river is called the 'Ganga of the South'?","Godavari","Yamuna","Narmada","Indus"],
["Which is the national capital of India?","New Delhi","Mumbai","Hyderabad","Kolkata"],
["Which mountain range is in the north of India?","Himalayas","Western Ghats","Eastern Ghats","Satpura"],
["Which crop is grown in winter (Rabi)?","Wheat","Rice","Jute","Cotton"],
["Which is the largest desert in India?","Thar Desert","Gobi Desert","Sahara Desert","Kalahari Desert"]],
normal: [
["How many states are there in India?","28","25","30","29"],
["Which city is called the 'City of Joy'?","Kolkata","Mumbai","Delhi","Chennai"],
["Which monument is in Agra?","Taj Mahal","Qutub Minar","Gateway of India","Charminar"],
["Which of these is a type of soil found in India?","Alluvial soil","Plastic soil","Rubber soil","Glass soil"],
["Which city is the capital of Maharashtra?","Mumbai","Pune","Nagpur","Nashik"],
["Who is the Head of the Government at the Centre?","Prime Minister","President","Chief Justice","Governor"],
["Which Mughal emperor built the Taj Mahal?","Shah Jahan","Babur","Akbar","Aurangzeb"],
["Which sea lies on the western coast of India?","Arabian Sea","Bay of Bengal","Red Sea","Dead Sea"]],
hard: [
["Who was the first Governor-General of independent India?","Lord Mountbatten","C. Rajagopalachari","Lord Curzon","Lord Wellesley"],
["Which Indian city was the capital of British India before Delhi?","Calcutta","Bombay","Madras","Lahore"],
["Which Indian freedom fighter gave the slogan 'Jai Hind'?","Subhas Chandra Bose","Bhagat Singh","Lala Lajpat Rai","Bal Gangadhar Tilak"],
["In which year did the Revolt of 1857 take place?","1857","1757","1947","1885"],
["Which part of the Indian Constitution lists Fundamental Rights?","Part III","Part I","Part IV","Part V"],
["Which Indian state has the highest literacy rate?","Kerala","Goa","Bihar","Rajasthan"],
["Which delta shared by India and Bangladesh is the world's largest?","Ganga–Brahmaputra delta","Nile delta","Mekong delta","Mississippi delta"],
["Who founded the Sikh religion?","Guru Nanak","Guru Gobind Singh","Guru Arjan","Guru Tegh Bahadur"]]
},
english: {
easy: [
["Choose the correct word: We ___ going to school.","are","is","am","be"],
["What is the plural of 'baby'?","Babies","Babys","Babyes","Babis"],
["Which word is an adverb?","Slowly","Slow","Slowness","Slower"],
["What is the opposite of 'strong'?","Weak","Tall","Fast","Big"],
["Choose the correct article: ___ elephant is big.","An","A","The only","Some"],
["Which word is a noun?","Happiness","Happy","Happily","Happier"],
["What is the past tense of 'run'?","ran","runned","running","runs"],
["Which word means 'not true'?","False","Real","Correct","Actual"]],
normal: [
["Which sentence uses the correct punctuation?","Where do you live?","Where do you live.","Where do you live!","Where do you live,"],
["Find the verb: The children played football.","played","children","football","The"],
["What is the comparative form of 'good'?","Better","Gooder","Best","More good"],
["What is the plural of 'tooth'?","Teeth","Tooths","Teeths","Toothes"],
["A word that joins two sentences is called?","Conjunction","Noun","Adjective","Pronoun"],
["Which word is a synonym of 'quick'?","Fast","Slow","Late","Lazy"],
["Choose the correct word: He is ___ honest man.","an","a","the only","some"],
["What is the superlative of 'tall'?","Tallest","Taller","Most tall","Tallst"]],
hard: [
["Choose the correct word: If I ___ a bird, I would fly.","were","was","am","be"],
["What is the meaning of the idiom 'break the ice'?","Start a conversation","Break something cold","Get angry","Run away"],
["Identify the figure of speech: 'The wind whispered.'","Personification","Simile","Metaphor","Alliteration"],
["Which is the correct reported speech? He said, 'I am happy.'","He said that he was happy.","He said that he is happy.","He said that I was happy.","He says he were happy."],
["What is the plural of 'analysis'?","Analyses","Analysises","Analysis","Analyzes"],
["Which word is a homophone of 'knight'?","Night","Knit","Kite","Nest"],
["Which prefix gives the opposite of 'possible'?","im-","un-","dis-","non-"],
["Identify the clause type: 'because it was raining'","Subordinate clause","Main clause","Simple sentence","Phrase only"]]
},
computer: {
easy: [
["Which is an input device?","Keyboard","Monitor","Printer","Speaker"],
["Which software is used for typing letters?","MS Word","MS Paint","Calculator","Media Player"],
["What does CPU stand for?","Central Processing Unit","Central Program Unit","Computer Power Unit","Core Print Unit"],
["Which one is an output device?","Printer","Mouse","Scanner","Microphone"],
["Which key is used to give a space?","Spacebar","Enter","Shift","Alt"],
["Which device stores data permanently?","Hard disk","RAM","Mouse","Speaker"],
["What is the shortcut to copy?","Ctrl + C","Ctrl + V","Ctrl + P","Ctrl + X"],
["What is the Internet?","A network of networks","A software","A printer","A mouse"]],
normal: [
["Which software is used to make spreadsheets?","MS Excel","MS Paint","Notepad","VLC"],
["What is the full form of USB?","Universal Serial Bus","United Serial Board","Universal Server Box","Unique Serial Bus"],
["What does an email address always contain?","@","#","$","%"],
["Which shortcut saves a file?","Ctrl + S","Ctrl + P","Ctrl + N","Ctrl + O"],
["Which of these is a search engine?","Google","Windows","Excel","Paint"],
["What is a folder?","A place to store files","A type of virus","A key","A cable"],
["The smallest dot on a screen is called a?","Pixel","Byte","Icon","Cell"],
["What is the full form of PC?","Personal Computer","Private Computer","Power Computer","Public Computer"]],
hard: [
["What is the full form of HTTP?","HyperText Transfer Protocol","HighText Transmission Process","HyperText Transfer Process","HyperTool Text Protocol"],
["Who is known as the Father of the Computer?","Charles Babbage","Alan Turing","Bill Gates","Steve Jobs"],
["Which of these is a type of malware?","Trojan","Pixel","Cursor","Folder"],
["Which number system uses only 0 and 1?","Binary","Decimal","Octal","Hexadecimal"],
["What is 1 GB equal to (commonly)?","1024 MB","100 MB","1000 KB only","512 MB"],
["Which programming language was created for the web page structure?","HTML","C","Python","Java"],
["Which cell reference is correct in a spreadsheet?","B7","7B","B-7","7-B"],
["What is a 'firewall'?","Security system for networks","A fire alarm","A type of cable","A printer part"]]
},
gk: {
easy: [
["Who is called the 'Iron Man of India'?","Sardar Vallabhbhai Patel","Jawaharlal Nehru","Subhas Chandra Bose","Lal Bahadur Shastri"],
["Which is the national bird of India?","Peacock","Eagle","Swan","Parrot"],
["How many colours are there in a rainbow?","7","6","8","9"],
["What is the capital of Japan?","Tokyo","Beijing","Seoul","Bangkok"],
["Which is the largest ocean?","Pacific Ocean","Atlantic Ocean","Indian Ocean","Arctic Ocean"],
["Which planet is known as the Blue Planet?","Earth","Neptune","Uranus","Mars"],
["Which is the tallest mountain in the world?","Mount Everest","K2","Kanchenjunga","Mount Fuji"],
["Which animal is the largest on land?","Elephant","Rhinoceros","Giraffe","Bear"]],
normal: [
["Who wrote the Indian national song 'Vande Mataram'?","Bankim Chandra Chatterjee","Rabindranath Tagore","Iqbal","Subramania Bharati"],
["Which country gifted the Statue of Liberty to the USA?","France","England","Germany","Italy"],
["Which is the national game of Japan (traditional sport)?","Sumo","Cricket","Football","Hockey"],
["How many Olympic rings are there?","5","4","6","7"],
["Which gas is called laughing gas?","Nitrous oxide","Nitrogen","Oxygen","Helium"],
["Who invented the light bulb (commonly credited)?","Thomas Edison","Alexander Bell","Isaac Newton","Marie Curie"],
["Which is the smallest bone in the human body?","Stapes","Femur","Tibia","Ulna"],
["Which Indian city is known as the 'Silicon Valley of India'?","Bengaluru","Hyderabad","Chennai","Pune"]],
hard: [
["Which Indian was the first to win a Nobel Prize?","Rabindranath Tagore","C.V. Raman","Mother Teresa","Amartya Sen"],
["Which is the longest river in the world (commonly cited)?","Nile","Ganga","Yangtze","Mississippi"],
["Which country has the largest population in the world (recent estimates)?","India","China","USA","Indonesia"],
["The Great Wall is in which country?","China","Japan","India","Mongolia"],
["Who was the first Indian to travel in space?","Rakesh Sharma","Kalpana Chawla","Ravish Malhotra","Vikram Sarabhai"],
["Which organisation looks after world health?","WHO","UNESCO","UNICEF","IMF"],
["The headquarters of the United Nations is in?","New York","Geneva","Paris","London"],
["Which Indian city hosts the Gateway of India?","Mumbai","Delhi","Kolkata","Chennai"]]
}
});

addBank(5, {
maths: {
easy: [
["What is 9 × 12?","108","96","112","118"],
["What is 6,000 − 2,500?","3,500","3,400","4,500","3,600"],
["What is 3/8 + 2/8?","5/8","5/16","6/8","1/8"],
["How many degrees are in a right angle?","90°","180°","45°","60°"],
["What is the perimeter of a square with side 12 cm?","48 cm","24 cm","144 cm","36 cm"],
["Which is a prime number?","13","15","21","27"],
["How many minutes are there in 2½ hours?","150","120","180","130"],
["What is 0.5 as a fraction?","1/2","1/5","5/10 of 2","2/5"]],
normal: [
["What is 456 × 12?","5,472","4,572","5,372","5,482"],
["Find the LCM of 6 and 8.","24","12","48","14"],
["What is 2/3 of 90?","60","30","45","75"],
["What is the area of a square with side 15 cm?","225 sq cm","60 sq cm","150 sq cm","30 sq cm"],
["What is 7.5 + 2.75?","10.25","9.25","10.75","9.75"],
["Convert 3.5 km to metres.","3,500 m","350 m","35,000 m","305 m"],
["What is 25% of 80?","20","25","16","40"],
["Which number is divisible by 9?","729","730","731","745"]],
hard: [
["Solve: 2x + 3 = 4x − 9. x = ?","6","3","−6","12"],
["What is the HCF of 84 and 126?","42","21","14","28"],
["What is (−6)² + 3³?","63","9","−9","45"],
["A train goes 360 km in 4 hours. What is its speed?","90 km/h","80 km/h","100 km/h","120 km/h"],
["What is the simple interest on ₹2,000 at 5% per annum for 3 years?","₹300","₹150","₹100","₹600"],
["What is the area of a circle with radius 7 cm (π = 22/7)?","154 sq cm","44 sq cm","49 sq cm","308 sq cm"],
["What is the next term: 1, 4, 9, 16, 25, __?","36","30","35","49"],
["If a:b = 3:5 and b = 20, what is a?","12","15","8","10"]]
},
science: {
easy: [
["Which gas do plants give out during photosynthesis?","Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],
["Which organ is used for breathing?","Lungs","Kidneys","Liver","Intestine"],
["What is the closest star to Earth?","The Sun","Polaris","Sirius","Alpha Centauri"],
["Which is a conductor of heat?","Copper","Wood","Rubber","Plastic"],
["Which is the largest organ of the human body?","Skin","Liver","Heart","Brain"],
["Which process makes clouds form?","Condensation","Melting","Sublimation","Freezing"],
["Which vitamin helps build strong bones?","Vitamin D","Vitamin A","Vitamin B","Vitamin C"],
["Which part of the plant makes seeds?","Flower","Root","Stem","Leaf"]],
normal: [
["Which type of teeth are used for tearing food?","Canines","Incisors","Molars","Premolars"],
["What is the chemical symbol of iron?","Fe","Ir","In","I"],
["Which part of the eye is the coloured part?","Iris","Pupil","Retina","Cornea"],
["Which force opposes motion between two surfaces?","Friction","Gravity","Magnetism","Tension"],
["What is the process of loss of water from leaves called?","Transpiration","Respiration","Germination","Digestion"],
["Which planet has the most prominent rings?","Saturn","Mars","Mercury","Earth"],
["What do we call a mixture of a solid dissolved in a liquid?","Solution","Suspension only","Element","Compound"],
["What type of energy is stored in food?","Chemical energy","Heat energy","Sound energy","Light energy"]],
hard: [
["What is the atomic number of carbon?","6","12","8","4"],
["Which gas is released when zinc reacts with dilute sulphuric acid?","Hydrogen","Oxygen","Carbon dioxide","Nitrogen"],
["What is the formula of glucose?","C₆H₁₂O₆","C₁₂H₂₂O₁₁","CH₄","C₂H₅OH"],
["Which organelle is the site of photosynthesis?","Chloroplast","Mitochondria","Ribosome","Golgi body"],
["Light travels fastest through which medium?","Vacuum","Water","Glass","Air"],
["Which law states that every action has an equal and opposite reaction?","Newton's Third Law","Newton's First Law","Newton's Second Law","Law of gravitation"],
["Which is the main pigment responsible for human skin colour?","Melanin","Keratin","Haemoglobin","Carotene"],
["What is the process by which a solid changes directly to gas?","Sublimation","Evaporation","Condensation","Deposition"]]
},
sst: {
easy: [
["Who was the first Prime Minister of India?","Jawaharlal Nehru","Sardar Patel","Rajendra Prasad","Indira Gandhi"],
["Which is the longest river in India?","Ganga","Godavari","Narmada","Mahanadi"],
["Which direction does a compass needle point to?","North","South","East","West"],
["Which is the national animal of India?","Bengal tiger","Lion","Leopard","Elephant"],
["In which city is the Gateway of India?","Mumbai","Delhi","Chennai","Kolkata"],
["Which festival marks the harvest in Tamil Nadu?","Pongal","Baisakhi","Onam","Bihu"],
["Which is the capital of Uttar Pradesh?","Lucknow","Kanpur","Varanasi","Agra"],
["Which is the highest peak in India?","Kanchenjunga","Nanda Devi","Mount Everest","K2"]],
normal: [
["Who was the founder of the Mughal Empire in India?","Babur","Akbar","Humayun","Aurangzeb"],
["Which is the largest river island in the world, located in India?","Majuli","Diu","Salsette","Elephanta"],
["The Indus Valley Civilisation city 'Mohenjo-daro' is located in present-day?","Pakistan","Nepal","Bhutan","Afghanistan"],
["What is the lowest layer of the atmosphere called?","Troposphere","Stratosphere","Exosphere","Ionosphere"],
["How many Union Territories does India have (currently)?","8","7","9","6"],
["Which is the Indian national song?","Vande Mataram","Jana Gana Mana","Saare Jahan Se Achha","Vaishnav Jan To"],
["Who composed the Indian national anthem?","Rabindranath Tagore","Bankim Chandra Chatterjee","Sarojini Naidu","Iqbal"],
["Which plateau covers most of South India?","Deccan Plateau","Malwa Plateau","Chota Nagpur Plateau","Tibetan Plateau"]],
hard: [
["Which Mauryan emperor adopted Buddhism after the Kalinga War?","Ashoka","Chandragupta","Bindusara","Harsha"],
["The Jallianwala Bagh massacre took place in?","1919","1857","1930","1942"],
["Which article of the Indian Constitution abolishes untouchability?","Article 17","Article 14","Article 21","Article 19"],
["Which is the largest district of India by area?","Kachchh","Jaisalmer","Leh","Barmer"],
["The Tropic of Cancer does NOT pass through which state?","Odisha","Gujarat","Rajasthan","Jharkhand"],
["Which Gupta ruler is called the 'Napoleon of India'?","Samudragupta","Chandragupta II","Skandagupta","Kumaragupta"],
["The 'Quit India Movement' was launched in?","1942","1930","1920","1947"],
["Which Indian city is known as the Silk City of Bihar?","Bhagalpur","Gaya","Patna","Darbhanga"]]
},
english: {
easy: [
["Choose the correct word: He ___ to school daily.","goes","go","going","gone"],
["What is the plural of 'city'?","Cities","Citys","Cityes","Citis"],
["What is the opposite of 'success'?","Failure","Victory","Win","Gain"],
["Which word is an adjective?","Brave","Bravely","Bravery","Brave-ness"],
["What is the past tense of 'buy'?","bought","buyed","boughten","buys"],
["Which word has the same meaning as 'tiny'?","Small","Huge","Large","Heavy"],
["Fill in the blank: She is ___ than her sister.","taller","tall","tallest","more tall"],
["Which is a proper noun?","Mumbai","girl","school","river"]],
normal: [
["Choose the correct form: I have ___ my homework.","done","did","do","doing"],
["Which sentence is in the passive voice?","The cake was eaten by him.","He ate the cake.","He is eating cake.","He will eat the cake."],
["What is the antonym of 'transparent'?","Opaque","Clear","Thin","Bright"],
["Which word is correctly spelt?","Necessary","Neccessary","Necesary","Nesessary"],
["Choose the correct preposition: He is good ___ maths.","at","in","of","by"],
["What is the plural of 'sheep'?","Sheep","Sheeps","Sheepes","Sheepen"],
["What is a noun that names a feeling called?","Abstract noun","Proper noun","Common noun","Collective noun"],
["What is the synonym of 'courageous'?","Brave","Timid","Weak","Quiet"]],
hard: [
["Choose the correct sentence.","Hardly had he arrived when it rained.","Hardly he had arrived when it rained.","Hardly had he arrived than it rained.","Hardly he arrived when it rained."],
["What does the idiom 'once in a blue moon' mean?","Very rarely","Every night","Very often","Never"],
["Identify the figure of speech: 'He is as brave as a lion.'","Simile","Metaphor","Hyperbole","Irony"],
["Choose the correct word: The committee ___ divided in its opinion.","was","were being","are","have"],
["What is the past perfect form of 'She writes a letter'?","She had written a letter.","She has written a letter.","She wrote a letter.","She was writing a letter."],
["Which word is a gerund in: 'Swimming is good exercise.'?","Swimming","good","exercise","is"],
["What is the meaning of 'benevolent'?","Kind and generous","Cruel","Lazy","Angry"],
["What is the plural of 'criterion'?","Criteria","Criterions","Criterias","Criterium"]]
},
computer: {
easy: [
["Which device is used to point and click?","Mouse","Keyboard","Printer","Speaker"],
["Which of these is system software?","Operating system","MS Word","MS Paint","Games"],
["Which software is used for calculations in tables?","MS Excel","MS Paint","Notepad","VLC"],
["What does RAM store?","Temporary data","Permanent data only","Photos only","Nothing"],
["What is a file?","A collection of data stored under a name","A type of cable","A printer ink","A key"],
["Which key combination pastes text?","Ctrl + V","Ctrl + C","Ctrl + Z","Ctrl + X"],
["Which is an example of an output device?","Speaker","Joystick","Scanner","Mouse"],
["What is the full form of CPU?","Central Processing Unit","Control Panel Unit","Core Process Unit","Central Program Unit"]],
normal: [
["Which of these is a programming language?","Scratch","Chrome","Windows","Paint"],
["What is the extension of an Excel file?",".xlsx",".docx",".pptx",".png"],
["Which is used to connect to the Internet wirelessly?","Wi-Fi","HDMI","VGA","USB cable"],
["What is a hyperlink?","A clickable link to another page","A kind of virus","A printer","A type of key"],
["Which is a type of software that harms your computer?","Malware","Freeware","Shareware","Firmware"],
["The brain of the computer is?","Microprocessor","Mouse","Monitor","Speaker"],
["What does the 'Delete' key do?","Removes the selected item or character","Prints a page","Saves a file","Opens a folder"],
["What is a pixel?","Smallest dot of a screen image","A type of file","A virus","A folder"]],
hard: [
["What is the decimal value of binary 1010?","10","8","12","5"],
["What does LAN stand for?","Local Area Network","Large Area Network","Long Access Network","Local Access Node"],
["Which of these is an example of an algorithm?","Step-by-step instructions to solve a problem","A computer virus","A type of cable","A website"],
["Which protocol is used to send email?","SMTP","FTP","HTTP","SSH"],
["What is 'cloud storage'?","Storing data on remote internet servers","Storing data on paper","Storing in clouds","A type of mouse"],
["What is the output of a flowchart's diamond shape (typically)?","A decision","A start","A process","An input"],
["Which is the file extension of a picture?",".jpg",".exe",".mp3",".txt"],
["In Scratch, what do we use to build programs?","Blocks","Cables","Chips","Papers"]]
},
gk: {
easy: [
["Which is the capital of India?","New Delhi","Mumbai","Chennai","Bengaluru"],
["Which planet is called the Red Planet?","Mars","Mercury","Neptune","Saturn"],
["Who chaired the Drafting Committee of the Indian Constitution?","B.R. Ambedkar","Gandhi","Nehru","Tagore"],
["Which is the largest ocean?","Pacific","Atlantic","Indian","Arctic"],
["Which sport is associated with Wimbledon?","Tennis","Cricket","Football","Hockey"],
["What is the national fruit of India?","Mango","Apple","Banana","Orange"],
["Which metal is liquid at room temperature?","Mercury","Iron","Gold","Copper"]],
normal: [
["Who discovered America in 1492?","Christopher Columbus","Vasco da Gama","James Cook","Marco Polo"],
["What is the currency of the USA?","US Dollar","Pound","Euro","Yen"],
["Which Indian state is known as 'God's Own Country'?","Kerala","Goa","Sikkim","Assam"],
["How many bones are in an adult human body?","206","305","106","250"],
["Who was the first Indian woman to win an Olympic medal?","Karnam Malleswari","P.V. Sindhu","Mary Kom","Saina Nehwal"],
["Which is the largest country by area?","Russia","Canada","China","USA"],
["Which is the smallest country in the world?","Vatican City","Monaco","Malta","San Marino"],
["Which Indian sportsman is called the 'Master Blaster'?","Sachin Tendulkar","Virat Kohli","M.S. Dhoni","Rahul Dravid"]],
hard: [
["Who was the first person to reach the summit of Mount Everest?","Edmund Hillary and Tenzing Norgay","George Mallory","Reinhold Messner","Junko Tabei"],
["Which Indian scientist won the Nobel Prize in Physics in 1930?","C.V. Raman","Homi Bhabha","S. Chandrasekhar","Jagadish Bose"],
["Which is the largest lake in India (by area, freshwater)?","Wular Lake","Chilika Lake","Dal Lake","Loktak Lake"],
["Which organisation awards the Nobel Prizes (the awarding body for Peace Prize)?","Norwegian Nobel Committee","UN","WHO","UNESCO"],
["Which year did India launch its first satellite 'Aryabhata'?","1975","1969","1984","1999"],
["Which organisation launched Chandrayaan missions?","ISRO","NASA","DRDO","BARC"],
["Who is known as the 'Nightingale of India'?","Sarojini Naidu","Lata Mangeshkar","Indira Gandhi","Annie Besant"],
["Which is the national aquatic animal of India?","Ganges river dolphin","Blue whale","Whale shark","Sea turtle"]]
}
});

addBank(6, {
maths: {
easy: [],
normal: [
["Find the LCM of 15, 20 and 30.","60","30","120","90"],
["What is 3/4 ÷ 3/8?","2","1/2","9/32","3/2"],
["Simplify: −7 + 12 − 3","2","−2","8","−8"],
["What is the perimeter of a rectangle 14 cm by 9 cm?","46 cm","23 cm","126 cm","32 cm"],
["Find the value of x: x + 12 = 3x − 8.","10","2","4","20"],
["What is 35% of 600?","210","180","250","350"],
["How many lines of symmetry does a regular hexagon have?","6","3","4","12"],
["What is the area of a triangle with base 14 cm and height 9 cm?","63 sq cm","126 sq cm","23 sq cm","31.5 sq cm"],
["Express 0.375 as a fraction in simplest form.","3/8","375/100","1/3","37/50"]],
hard: [
["If the roots of x² − 5x + 6 = 0 are a and b, find a² + b².","13","25","11","12"],
["What is the sum of the first 20 natural numbers?","210","200","420","190"],
["How many diagonals does a decagon have?","35","45","20","40"],
["Find sin 30° + cos 60°.","1","1/2","√3","0"],
["The compound interest on ₹10,000 at 10% p.a. for 2 years is?","₹2,100","₹2,000","₹1,000","₹2,200"],
["What is the volume of a sphere of radius 3 cm (in terms of π)?","36π cm³","12π cm³","27π cm³","9π cm³"],
["If log₁₀ x = 3, what is x?","1000","30","300","10"],
["Find the HCF of 2⁴ × 3² and 2² × 3³.","36","108","72","12"],
["In how many ways can 4 different books be arranged on a shelf?","24","16","12","4"]]
},
science: {
easy: [],
normal: [
["Which part of the cell controls the entry and exit of substances?","Cell membrane","Nucleus","Mitochondria","Ribosome"],
["Which is a sedimentary rock?","Sandstone","Granite","Marble","Basalt"],
["What is the SI unit of temperature?","Kelvin","Celsius","Fahrenheit","Joule"],
["Which gas is used by plants in photosynthesis?","Carbon dioxide","Oxygen","Nitrogen","Methane"],
["Which blood vessels carry blood away from the heart?","Arteries","Veins","Capillaries","Lymph vessels"],
["What type of mirror is used as a rear-view mirror in vehicles?","Convex mirror","Concave mirror","Plane mirror","Cylindrical mirror"],
["Which separation method is used to separate salt from sea water?","Evaporation","Filtration","Magnetic separation","Sieving"],
["What is the chemical name of baking soda?","Sodium bicarbonate","Sodium chloride","Calcium carbonate","Sodium hydroxide"],
["Which part of the plant is the male reproductive part of a flower?","Stamen","Pistil","Sepal","Ovule"]],
hard: [
["What is the pH range of acids?","Less than 7","Greater than 7","Exactly 7","14"],
["Which element has the atomic number 11?","Sodium","Neon","Magnesium","Fluorine"],
["Which law states V = IR?","Ohm's law","Boyle's law","Newton's law","Faraday's law"],
["What is the SI unit of power?","Watt","Joule","Newton","Pascal"],
["What is the focal length of a plane mirror?","Infinity","Zero","1 m","10 cm"],
["Which cell organelle is called the 'suicide bag'?","Lysosome","Golgi body","Ribosome","Vacuole"],
["Which gas is evolved when calcium carbonate reacts with dilute HCl?","Carbon dioxide","Hydrogen","Oxygen","Chlorine"],
["What is the acceleration due to gravity on Earth (approx.)?","9.8 m/s²","6.7 m/s²","1.6 m/s²","98 m/s²"],
["Which hormone regulates blood sugar level?","Insulin","Adrenaline","Thyroxine","Oestrogen"]]
},
sst: {
easy: [],
normal: [
["Who was the founder of the Mauryan Empire?","Chandragupta Maurya","Ashoka","Bimbisara","Harsha"],
["Which emperor fought the Kalinga War in 261 BCE?","Ashoka","Chandragupta","Bindusara","Samudragupta"],
["Which line of latitude passes through the middle of India?","Tropic of Cancer","Equator","Tropic of Capricorn","Arctic Circle"],
["What is the longest river of peninsular India?","Godavari","Krishna","Kaveri","Narmada"],
["Which Veda is the oldest?","Rigveda","Samaveda","Yajurveda","Atharvaveda"],
["Which body makes laws in an Indian state?","State Legislature","Supreme Court","Gram Sabha","Election Commission"],
["Which is the largest continent?","Asia","Africa","North America","Europe"],
["Who wrote the Arthashastra?","Kautilya (Chanakya)","Kalidasa","Banabhatta","Megasthenes"],
["Which mountain range separates India from Central Asia?","Himalayas","Aravalli","Satpura","Vindhya"]],
hard: [
["Which Article of the Indian Constitution guarantees the Right to Equality before law?","Article 14","Article 19","Article 21","Article 32"],
["The Battle of Panipat (first) was fought in?","1526","1556","1761","1192"],
["Who was the Viceroy at the time of the Partition of Bengal (1905)?","Lord Curzon","Lord Minto","Lord Ripon","Lord Canning"],
["Which Harappan site is famous for its Great Bath?","Mohenjo-daro","Harappa","Lothal","Kalibangan"],
["Which is the largest saltwater lake in India?","Chilika Lake","Wular Lake","Sambhar Lake","Loktak Lake"],
["Who founded the Indian National Army (Azad Hind Fauj) in Southeast Asia?","Subhas Chandra Bose","Rash Behari Bose","Mohan Singh","Lakshmi Sahgal"],
["Which treaty ended the Second Anglo-Mysore War (1784)?","Treaty of Mangalore","Treaty of Srirangapatna","Treaty of Bassein","Treaty of Salbai"],
["The Himalayan Rivers are called perennial because?","They flow all year round","They dry up in summer","They flow only in monsoon","They flow underground"],
["Which Indian Act of 1935 introduced provincial autonomy?","Government of India Act, 1935","Indian Councils Act, 1909","Rowlatt Act","Pitt's India Act"]]
},
english: {
easy: [],
normal: [
["Choose the correct form: Neither he nor I ___ going.","am","is","are","were"],
["What is the past perfect of 'go'?","had gone","has gone","went","was going"],
["Find the adverb: 'She completed the work carefully.'","carefully","completed","work","She"],
["Choose the right word: The teacher gave us ___ advice.","some","an","many","few"],
["What is the antonym of 'expand'?","Contract","Grow","Stretch","Increase"],
["Which is a compound sentence?","I wanted to go, but it rained.","I went home.","Because it rained, I stayed.","Running fast."],
["What is the plural of 'life'?","Lives","Lifes","Lifs","Life"],
["What is the meaning of the idiom 'spill the beans'?","Reveal a secret","Waste food","Make a mess","Cook dinner"],
["Choose the correct spelling:","Government","Goverment","Govermment","Govrnment"]],
hard: [
["Identify the figure of speech: 'The pen is mightier than the sword.'","Metonymy","Simile","Alliteration","Onomatopoeia"],
["Choose the correct sentence.","Had I known, I would have helped.","If I would have known, I would help.","Had I knew, I would help.","If I had know, I help."],
["Which is the correct indirect speech of: He said, 'I will come tomorrow.'","He said that he would come the next day.","He said that he will come tomorrow.","He said he comes tomorrow.","He told that he would come tomorrow."],
["What is the meaning of 'ephemeral'?","Lasting a very short time","Eternal","Very large","Delicate in flavour"],
["What is the plural of 'phenomenon'?","Phenomena","Phenomenons","Phenomenas","Phenomenes"],
["Find the dangling modifier error: 'Walking down the street, the trees looked beautiful.'","The trees were not walking","Wrong tense","Wrong preposition","No error"],
["Which word is a synonym of 'meticulous'?","Careful","Careless","Hasty","Lazy"],
["What is the term for a word that imitates a sound?","Onomatopoeia","Alliteration","Hyperbole","Oxymoron"],
["Identify the tense: 'By next year, she will have completed her course.'","Future perfect","Future continuous","Simple future","Present perfect"]]
},
computer: {
easy: [],
normal: [
["What is the extension of a PowerPoint file?",".pptx",".docx",".xlsx",".txt"],
["What is the purpose of an operating system?","Manages hardware and software","Prints documents","Connects to the Internet only","Stores only photos"],
["Which of these is a cell address in a spreadsheet?","C4","4C","C-4","4-C"],
["What does the formula =SUM(A1:A5) do?","Adds values in A1 to A5","Multiplies A1 to A5","Counts only text","Finds the average"],
["Which unit is larger: MB or KB?","MB","KB","Both are equal","Neither"],
["What is the full form of IP in IP address?","Internet Protocol","Internal Program","Input Process","Interlink Port"],
["Which of these is an example of cyber bullying?","Sending hurtful messages online","Sharing a recipe","Playing a game","Reading news"],
["Which key combination opens Task Manager in Windows?","Ctrl + Shift + Esc","Ctrl + Alt + P","Alt + F4","Ctrl + T"],
["What is a 'bug' in programming?","An error in a program","A virus","A hardware part","A website"]],
hard: [
["What is the output of print(2 ** 3) in Python?","8","6","5","9"],
["Convert decimal 13 to binary.","1101","1011","1110","1001"],
["What does SQL stand for?","Structured Query Language","Simple Query Logic","System Question Language","Sequential Query List"],
["Which logic gate gives output 1 only when both inputs are 1?","AND","OR","NOT","XOR"],
["What is the time complexity of a single loop running n times?","O(n)","O(1)","O(n²)","O(log n)"],
["Which layer of the OSI model handles routing of packets?","Network layer","Physical layer","Session layer","Application layer"],
["Which of these is a non-volatile memory?","ROM","RAM","Cache","Register"],
["What does 'phishing' mean?","Tricking people to steal information","Fishing games","Cleaning a computer","Speeding up the Internet"],
["Which data structure works on First In First Out (FIFO)?","Queue","Stack","Tree","Graph"]]
},
gk: {
easy: [],
normal: [
["Who was the first woman President of India?","Pratibha Patil","Indira Gandhi","Sarojini Naidu","Droupadi Murmu"],
["Which gas is most abundant in the Earth's atmosphere?","Nitrogen","Oxygen","Carbon dioxide","Argon"],
["Who invented the World Wide Web?","Tim Berners-Lee","Bill Gates","Steve Jobs","Larry Page"],
["Which is the largest planet in our solar system?","Jupiter","Saturn","Neptune","Uranus"],
["Who wrote 'Gitanjali'?","Rabindranath Tagore","R.K. Narayan","Premchand","Kalidasa"],
["Which city hosted the 2024 Summer Olympics?","Paris","Tokyo","Los Angeles","London"],
["Which country is famous for the Eiffel Tower?","France","Italy","Spain","Germany"],
["Which Indian state has the highest population?","Uttar Pradesh","Maharashtra","Bihar","West Bengal"]],
hard: [
["Which Nobel Prize did Amartya Sen win in 1998?","Economics","Peace","Literature","Physics"],
["Who is the author of 'The Discovery of India'?","Jawaharlal Nehru","Mahatma Gandhi","B.R. Ambedkar","Sarojini Naidu"],
["Which is the deepest point in the world's oceans?","Mariana Trench","Puerto Rico Trench","Java Trench","Tonga Trench"],
["Which Indian was the first to win an individual Olympic gold medal?","Abhinav Bindra","Neeraj Chopra","Rajyavardhan Rathore","Leander Paes"],
["The Kyoto Protocol deals with?","Climate change","Nuclear weapons","Trade","Human rights"],
["Who was the first Chairman of ISRO?","Vikram Sarabhai","Satish Dhawan","A.P.J. Abdul Kalam","K. Sivan"],
["Which element is the most abundant in the universe?","Hydrogen","Helium","Oxygen","Carbon"],
["Which is the largest country of Africa by area?","Algeria","Nigeria","Egypt","South Africa"],
["The 'Green Revolution' in India is associated with?","M.S. Swaminathan","Verghese Kurien","Homi Bhabha","Vikram Sarabhai"]]
}
});

addBank(7, {
maths: {
easy: [
["What is 15 × 14?","210","200","225","190"],
["Simplify: 3/4 + 1/8","7/8","4/12","5/8","1"],
["What is the perimeter of a rectangle 11 cm × 6 cm?","34 cm","17 cm","66 cm","28 cm"],
["What is −5 × −4?","20","−20","−9","9"],
["Find 20% of 150.","30","20","15","25"],
["How many degrees are in the angles of a triangle together?","180°","360°","90°","270°"],
["What is the value of 5³?","125","15","25","625"],
["What is the area of a square of side 13 cm?","169 sq cm","52 sq cm","26 sq cm","143 sq cm"]],
normal: [
["Solve: 3(x + 4) = 27. x = ?","5","9","7","3"],
["What is the circumference of a circle of radius 14 cm (π = 22/7)?","88 cm","44 cm","154 cm","176 cm"],
["A shirt of ₹800 is sold at a 15% discount. What is the selling price?","₹680","₹720","₹120","₹690"],
["What is the area of a parallelogram with base 12 cm and height 7 cm?","84 sq cm","19 sq cm","42 sq cm","96 sq cm"],
["Simplify: (−3)² + (−2)³","1","−1","17","−17"],
["Find the median of 3, 9, 5, 7, 11.","7","5","9","6"],
["What is the probability of getting a head when a coin is tossed?","1/2","1/4","1","2"],
["If a:b = 2:3 and b:c = 4:5, what is a:c?","8:15","2:5","6:5","4:3"],
["Which of these is the Pythagorean triplet?","5, 12, 13","4, 5, 6","6, 7, 8","7, 8, 9"]],
hard: [
["Solve the quadratic: x² − 7x + 12 = 0.","x = 3 or 4","x = −3 or −4","x = 2 or 6","x = 1 or 12"],
["Find the sum of the first 15 terms of the AP 3, 7, 11, …","465","450","480","435"],
["What is the value of tan 45° + sin 90°?","2","1","√2","0"],
["If x + 1/x = 5, what is x² + 1/x²?","23","25","27","21"],
["How many diagonals does a polygon with 12 sides have?","54","66","44","48"],
["What is the volume of a cone with radius 7 cm and height 15 cm (π = 22/7)?","770 cm³","2310 cm³","1540 cm³","385 cm³"],
["The distance between the points (0, 0) and (6, 8) is?","10","14","12","8"],
["What is the compound interest on ₹5,000 at 20% p.a. for 2 years?","₹2,200","₹2,000","₹2,400","₹1,000"],
["Evaluate: log₂ 64.","6","8","4","32"]]
},
science: {
easy: [
["What is the unit of electric current?","Ampere","Volt","Ohm","Watt"],
["Which gas do we need for burning?","Oxygen","Nitrogen","Hydrogen","Carbon dioxide"],
["Which of these is a fossil fuel?","Coal","Wood","Solar panel","Wind"],
["Which part of the plant carries food to other parts?","Phloem","Xylem","Root hair","Stomata"],
["What is the process of making food in green plants?","Photosynthesis","Respiration","Digestion","Excretion"],
["Which mirror is used by dentists?","Concave mirror","Convex mirror","Plane mirror","Spherical mirror"],
["What is the boiling point of water at sea level?","100 °C","0 °C","50 °C","212 °C"],
["What type of rock is marble?","Metamorphic","Igneous","Sedimentary","Volcanic"]],
normal: [
["Which acid is present in our stomach?","Hydrochloric acid","Sulphuric acid","Nitric acid","Citric acid"],
["What do we call the change of a gas directly into a solid?","Deposition","Condensation","Sublimation","Freezing"],
["Which gas is produced during fermentation of sugar by yeast?","Carbon dioxide","Oxygen","Methane","Hydrogen"],
["Which organ produces bile?","Liver","Pancreas","Stomach","Gall bladder"],
["Which colour of light has the highest frequency in the visible spectrum?","Violet","Red","Green","Yellow"],
["What is the formula for speed?","Distance/Time","Time/Distance","Distance × Time","Mass/Volume"],
["What is a litmus paper used for?","Testing acids and bases","Measuring heat","Measuring sound","Measuring distance"],
["Which gas causes the greenhouse effect most notably?","Carbon dioxide","Argon","Neon","Helium"],
["Which part of the blood helps in clotting?","Platelets","Red blood cells","White blood cells","Plasma"]],
hard: [
["What is the electronic configuration of sodium (Z = 11)?","2, 8, 1","2, 8, 2","2, 1, 8","2, 9"],
["Which of these is the strongest acid?","Hydrochloric acid","Acetic acid","Carbonic acid","Citric acid"],
["What is the SI unit of pressure?","Pascal","Newton","Joule","Watt"],
["In which part of a cell does protein synthesis occur?","Ribosome","Nucleus","Lysosome","Vacuole"],
["What is the chemical formula of rust?","Fe₂O₃·xH₂O","FeO","Fe₃O₄ only","FeCl₃"],
["Which type of reaction is: 2H₂ + O₂ → 2H₂O?","Combination reaction","Decomposition reaction","Displacement reaction","Double displacement"],
["What is the work done if a force of 10 N moves an object 5 m in its direction?","50 J","15 J","2 J","5 J"],
["Which vitamin deficiency causes night blindness?","Vitamin A","Vitamin B12","Vitamin D","Vitamin C"],
["What is the speed of light in vacuum (approx.)?","3 × 10⁸ m/s","3 × 10⁶ m/s","3 × 10⁵ m/s","3 × 10¹⁰ m/s"]]
},
sst: {
easy: [
["Which Mughal emperor built the Taj Mahal?","Shah Jahan","Akbar","Babur","Humayun"],
["Which is the Head of the Indian State?","President","Prime Minister","Chief Minister","Governor"],
["Which river flows through Patna?","Ganga","Yamuna","Narmada","Kaveri"],
["Which is the highest mountain peak in the world?","Mount Everest","K2","Kanchenjunga","Makalu"],
["Which religion did Ashoka adopt after the Kalinga war?","Buddhism","Jainism","Hinduism","Sikhism"],
["Which direction does the Earth rotate?","West to East","East to West","North to South","South to North"],
["Which city is the capital of Rajasthan?","Jaipur","Jodhpur","Udaipur","Ajmer"]],
normal: [
["Who was the founder of the Delhi Sultanate (Slave dynasty)?","Qutb-ud-din Aibak","Iltutmish","Balban","Alauddin Khilji"],
["Which Mughal emperor introduced the Din-i-Ilahi?","Akbar","Jahangir","Shah Jahan","Aurangzeb"],
["Which is the main cause of the monsoon in India?","Differential heating of land and sea","Earth's revolution only","Moon's gravity","Volcanoes"],
["What is the Indian Parliament made up of?","President, Lok Sabha and Rajya Sabha","Only Lok Sabha","Supreme Court and High Courts","Governors"],
["Which empire was ruled by Krishnadevaraya?","Vijayanagara Empire","Maurya Empire","Gupta Empire","Chola Empire"],
["Which is the largest hot desert in the world?","Sahara","Thar","Gobi","Arabian"],
["What does GDP stand for?","Gross Domestic Product","General Domestic Price","Grand Development Plan","Government Domestic Policy"],
["Which battle in 1757 laid the foundation of British rule in India?","Battle of Plassey","Battle of Buxar","Battle of Panipat","Battle of Haldighati"],
["Which tribe is mainly found in Jharkhand?","Santhal","Gond","Bhil","Toda"]],
hard: [
["Who was the first Governor-General of Bengal under the Regulating Act 1773?","Warren Hastings","Lord Cornwallis","Robert Clive","Lord Wellesley"],
["Which Chola king built the Brihadeeswarar Temple at Thanjavur?","Rajaraja I","Rajendra I","Vijayalaya","Kulothunga"],
["Which Article of the Constitution is called the 'heart and soul' of the Constitution by Ambedkar?","Article 32","Article 14","Article 19","Article 21"],
["The Doctrine of Lapse was introduced by?","Lord Dalhousie","Lord Curzon","Lord Wellesley","Lord Canning"],
["Which was the first newspaper started by Gandhiji in South Africa?","Indian Opinion","Young India","Harijan","Navjivan"],
["Which is the largest river basin in India by catchment area?","Ganga basin","Godavari basin","Krishna basin","Indus basin"],
["What is the term for the sharing of power between the Centre and the States?","Federalism","Unitary system","Monarchy","Oligarchy"],
["Which agreement was signed between Gandhi and Irwin in 1931?","Gandhi–Irwin Pact","Poona Pact","Lucknow Pact","Cripps Proposal"],
["What is the latitude of the Tropic of Capricorn?","23½° S","23½° N","66½° S","0°"]]
},
english: {
easy: [
["Which is the correct plural of 'church'?","Churches","Churchs","Churchies","Churchen"],
["What is the past tense of 'teach'?","taught","teached","teaches","tought"],
["What is the opposite of 'victory'?","Defeat","Success","Win","Triumph"],
["Find the noun: 'Honesty is the best policy.'","Honesty","is","best","the"],
["Choose the correct word: She is ___ intelligent girl.","an","a","the only","some"],
["What is a synonym for 'brave'?","Courageous","Afraid","Weak","Lazy"],
["Which word is a conjunction?","although","quickly","happy","under"],
["Choose the correct pronoun: ___ is my friend.","She","Her","Hers","Herself"]],
normal: [
["Change into passive voice: 'They built a bridge.'","A bridge was built by them.","A bridge is built by them.","A bridge built them.","A bridge has built them."],
["Choose the right word: The news ___ good.","is","are","were","have"],
["Which is an example of a metaphor?","Time is a thief.","He runs like the wind.","She is as pretty as a picture.","Buzz went the bees."],
["What is the antonym of 'generous'?","Stingy","Kind","Bold","Rich"],
["What does the prefix 'un-' mean in 'unhappy'?","Not","Again","Before","Under"],
["Choose the correct form: If it rains, we ___ at home.","will stay","would stayed","stayed","stays"],
["Find the adjective: 'The old man walked slowly.'","old","man","walked","slowly"],
["What is the plural of 'knife'?","Knives","Knifes","Knifs","Knifies"],
["Choose the correct spelling:","Separate","Seperate","Seprate","Separete"]],
hard: [
["Choose the correct sentence.","Neither the teacher nor the students were present.","Neither the teacher nor the students was present.","Neither the teachers nor the student were present.","Neither teacher nor students is present."],
["Identify the figure of speech: 'Life is a journey.'","Metaphor","Simile","Hyperbole","Alliteration"],
["What is the meaning of the idiom 'to burn the midnight oil'?","To work late at night","To waste fuel","To cook at night","To sleep early"],
["Convert to indirect speech: She said, 'I am tired.'","She said that she was tired.","She said that she is tired.","She said I am tired.","She says that she was tired."],
["Which word is an oxymoron?","Deafening silence","Loud noise","Bright light","Fast car"],
["What is the synonym of 'obstinate'?","Stubborn","Flexible","Gentle","Calm"],
["Choose the correct tense: 'I ___ here since 2020.'","have lived","lived","am living","had live"],
["Which sentence is grammatically correct?","She doesn't know anything.","She don't know nothing.","She doesn't know nothing.","She not know anything."],
["Identify the clause: 'Although it was late, we continued.'","Subordinate clause","Main clause","Phrase","Compound sentence"]]
},
computer: {
easy: [
["Which is the brain of the computer?","CPU","RAM","Mouse","Monitor"],
["Which software is used to create presentations?","MS PowerPoint","MS Word","Notepad","Paint"],
["What is the shortcut for 'Select All'?","Ctrl + A","Ctrl + S","Ctrl + C","Ctrl + X"],
["What is an operating system?","Software that manages the computer","A game","A printer","A hardware part"],
["Which of these is a storage device?","Hard disk","Mouse","Keyboard","Speaker"],
["What does URL stand for?","Uniform Resource Locator","Universal Resource Link","Unique Real Locator","United Resource List"],
["Which cell reference is in the first row and first column of a spreadsheet?","A1","1A","A0","Z1"],
["What does 'www' stand for?","World Wide Web","Wide World Web","Web World Wide","World Web Wire"]],
normal: [
["Which function adds numbers in Excel?","SUM","ADD","TOTAL","COUNT"],
["What is the output of print('Hi' * 2) in Python?","HiHi","Hi2","Hi Hi 2","Error"],
["What is the full form of HTML?","HyperText Markup Language","HighText Machine Language","Hyper Transfer Markup Language","Home Tool Markup Language"],
["Which is a loop statement?","for","if","print","def"],
["What is 'bandwidth'?","Amount of data transferred per second","The size of a monitor","The speed of a CPU","A type of cable"],
["Which of these is an open-source operating system?","Linux","Windows","macOS","iOS"],
["Which of these is a cyber security threat?","Phishing","Backup","Encryption","Firewall"],
["What does a compiler do?","Converts source code into machine code","Types text","Designs web pages","Stores data"],
["What is the binary of decimal 5?","101","110","011","100"]],
hard: [
["What is the time complexity of binary search?","O(log n)","O(n)","O(n²)","O(1)"],
["Which data structure uses LIFO?","Stack","Queue","Array","Linked list"],
["What is the result of 1010 + 0101 in binary?","1111","1110","10000","1001"],
["Which protocol is used for secure web browsing?","HTTPS","FTP","SMTP","Telnet"],
["Which SQL command is used to retrieve data?","SELECT","INSERT","UPDATE","DELETE"],
["What does the 'DNS' do?","Converts domain names to IP addresses","Stores emails","Prints pages","Blocks viruses"],
["Which gate is called a universal gate?","NAND","AND","OR","XOR"],
["What is the hexadecimal value of decimal 255?","FF","EE","FE","F0"],
["Which Python function returns the length of a list?","len()","size()","count()","length()"]]
},
gk: {
easy: [
["Which is the largest ocean?","Pacific Ocean","Indian Ocean","Atlantic Ocean","Arctic Ocean"],
["Which planet is nearest to the Sun?","Mercury","Venus","Earth","Mars"],
["Who wrote the Indian national anthem?","Rabindranath Tagore","Bankim Chandra","Mahatma Gandhi","Sarojini Naidu"],
["Which gas do plants absorb?","Carbon dioxide","Oxygen","Neon","Helium"],
["Which Indian city is the 'Pink City'?","Jaipur","Jodhpur","Agra","Lucknow"],
["Who was the first President of India?","Dr. Rajendra Prasad","Dr. S. Radhakrishnan","Zakir Husain","V.V. Giri"],
["Which is the capital of Italy?","Rome","Milan","Venice","Naples"],
["Which sport is played at Wimbledon?","Tennis","Golf","Football","Cricket"]],
normal: [
["Which Indian won the 2020 Tokyo Olympics javelin gold?","Neeraj Chopra","Abhinav Bindra","Sushil Kumar","Vijender Singh"],
["Who is known as the 'Father of the Indian Constitution'?","B.R. Ambedkar","Jawaharlal Nehru","Rajendra Prasad","Sardar Patel"],
["Which organ is affected by hepatitis?","Liver","Lungs","Heart","Kidney"],
["Which element is a liquid metal at room temperature?","Mercury","Iron","Tin","Lead"],
["The Great Barrier Reef is located off the coast of?","Australia","USA","Brazil","India"],
["Who painted the 'Last Supper'?","Leonardo da Vinci","Picasso","Michelangelo","Raphael"],
["What is the currency of the UK?","Pound sterling","Euro","Dollar","Franc"],
["Which Indian city is known as the 'Silicon Valley of India'?","Bengaluru","Chennai","Hyderabad","Pune"],
["How many players are there in a hockey team on the field?","11","9","10","12"]],
hard: [
["Which Indian physicist discovered the 'Raman Effect'?","C.V. Raman","Homi Bhabha","Satyendra Nath Bose","J.C. Bose"],
["Which country hosted the first modern Olympic Games in 1896?","Greece","France","England","USA"],
["The International Date Line roughly follows which longitude?","180°","0°","90° E","90° W"],
["Who is the author of 'Wings of Fire'?","A.P.J. Abdul Kalam","R.K. Narayan","Amitav Ghosh","Ruskin Bond"],
["Which space mission first put a human on the Moon?","Apollo 11","Apollo 13","Gemini 4","Vostok 1"],
["What is the capital of Brazil?","Brasília","Rio de Janeiro","São Paulo","Salvador"],
["Which Indian river is known as 'Sorrow of Bihar'?","Kosi","Ganga","Son","Gandak"],
["Who discovered the structure of DNA (with Watson)?","Francis Crick","Gregor Mendel","Louis Pasteur","Charles Darwin"],
["Which amendment lowered the voting age in India to 18?","61st Amendment","42nd Amendment","44th Amendment","73rd Amendment"]]
}
});

addBank(8, {
maths: {
easy: [
["What is the value of (−4)²?","16","−16","8","−8"],
["Find the square root of 196.","14","16","13","12"],
["What is 12.5% of 160?","20","16","25","18"],
["Simplify: 2⁴ × 2³","2⁷","2¹²","4⁷","2¹"],
["What is the area of a rectangle 15 m × 8 m?","120 sq m","46 sq m","23 sq m","80 sq m"],
["Solve: 5x = 75. x = ?","15","25","10","70"],
["What is the sum of the interior angles of a quadrilateral?","360°","180°","270°","540°"],
["Expand: (a + b)²","a² + 2ab + b²","a² + b²","a² − b²","a² + ab + b²"]],
normal: [
["Factorise: x² − 49","(x − 7)(x + 7)","(x − 7)²","(x + 7)²","(x − 49)(x + 1)"],
["The cube root of 1728 is?","12","14","16","24"],
["A sum of ₹4,000 amounts to ₹4,840 at simple interest in 3 years. What is the rate?","7%","5%","8%","6%"],
["What is the volume of a cube with edge 9 cm?","729 cm³","81 cm³","243 cm³","486 cm³"],
["Solve: (2x − 3)/5 = 3","x = 9","x = 6","x = 8","x = 12"],
["What is the sum of the interior angles of a hexagon?","720°","540°","900°","360°"],
["Find the mean of the first 10 natural numbers.","5.5","5","6","10"],
["What is 0.00045 in standard form?","4.5 × 10⁻⁴","4.5 × 10⁻³","45 × 10⁻⁵","4.5 × 10⁴"],
["Find the discount if the marked price is ₹1,200 and the discount is 25%.","₹300","₹250","₹400","₹900"]],
hard: [
["Find the roots of 2x² − 5x − 3 = 0.","x = 3 or −1/2","x = −3 or 1/2","x = 5 or 1","x = 2 or −3"],
["If sin θ = 3/5, what is cos θ?","4/5","3/4","5/3","5/4"],
["Find the 20th term of the AP 5, 9, 13, …","81","85","77","79"],
["How many 3-digit numbers are divisible by 7?","128","129","130","127"],
["What is the sum of the infinite series 1 + 1/2 + 1/4 + …?","2","1","3","Infinity"],
["The distance of the point (3, 4) from the origin is?","5","7","√7","12"],
["If the radius of a sphere is doubled, its volume becomes how many times?","8","2","4","6"],
["The probability of drawing an ace from a standard deck is?","1/13","1/52","4/13","1/4"],
["What is the value of i² where i = √−1?","−1","1","i","0"]]
},
science: {
easy: [
["What is the smallest unit of life?","Cell","Tissue","Organ","Atom"],
["Which gas is known as laughing gas?","Nitrous oxide","Nitrogen","Oxygen","Hydrogen"],
["Which force keeps planets in orbit around the Sun?","Gravity","Friction","Magnetism","Tension"],
["Which is a physical change?","Melting of ice","Burning of paper","Rusting of iron","Cooking an egg"],
["Which part of the cell contains DNA?","Nucleus","Cell wall","Cytoplasm","Vacuole"],
["Which type of microorganism causes malaria?","Protozoa (Plasmodium)","Virus","Bacteria","Fungus"],
["What is the SI unit of force?","Newton","Joule","Watt","Pascal"],
["Which metal is the best conductor of electricity?","Silver","Iron","Aluminium","Lead"]],
normal: [
["Which acid is found in vinegar?","Acetic acid","Citric acid","Lactic acid","Formic acid"],
["What is the process of conversion of sugar into alcohol called?","Fermentation","Respiration","Distillation","Evaporation"],
["How many chromosomes are in a normal human body cell?","46","23","44","48"],
["What type of lens is used in a magnifying glass?","Convex lens","Concave lens","Plane lens","Cylindrical lens"],
["Which is the sex hormone in males?","Testosterone","Oestrogen","Insulin","Thyroxine"],
["What is the unit of frequency?","Hertz","Decibel","Newton","Ampere"],
["Which of these is a non-metal that conducts electricity?","Graphite","Sulphur","Phosphorus","Iodine"],
["Which gas is produced when metal reacts with acid?","Hydrogen","Oxygen","Nitrogen","Helium"],
["Which crop is a Kharif crop?","Paddy","Wheat","Mustard","Barley"]],
hard: [
["What is the SI unit of electric charge?","Coulomb","Ampere","Volt","Farad"],
["Which of these is the principal ore of aluminium?","Bauxite","Hematite","Cinnabar","Galena"],
["Who proposed the concept of natural selection?","Charles Darwin","Gregor Mendel","Lamarck","Louis Pasteur"],
["The pH of blood is approximately?","7.4","6.0","8.5","5.5"],
["Which reaction is: Fe + CuSO₄ → FeSO₄ + Cu?","Displacement reaction","Combination reaction","Decomposition reaction","Double displacement"],
["What is the focal length of a convex lens of power +2 D?","50 cm","2 m","20 cm","2 cm"],
["In which organelle is ATP mainly produced?","Mitochondria","Chloroplast","Ribosome","Lysosome"],
["Which type of mirror forms a virtual, erect and enlarged image?","Concave mirror (object close)","Convex mirror","Plane mirror","Cylindrical mirror"],
["What is Avogadro's number (approx.)?","6.022 × 10²³","6.022 × 10¹⁹","3 × 10⁸","9.8 × 10²³"]]
},
sst: {
easy: [
["Who was the first Governor-General of independent India?","Lord Mountbatten","C. Rajagopalachari","Lord Curzon","Lord Canning"],
["Which movement did Gandhiji launch in 1920?","Non-Cooperation Movement","Quit India Movement","Civil Disobedience Movement","Swadeshi Movement"],
["Which is the largest river in India by volume?","Brahmaputra","Ganga","Godavari","Yamuna"],
["Which Article gives Fundamental Right to Life?","Article 21","Article 14","Article 19","Article 32"],
["Who built the Qutub Minar's first storey?","Qutb-ud-din Aibak","Akbar","Shah Jahan","Babur"],
["Which soil is best for cotton cultivation?","Black soil","Alluvial soil","Red soil","Laterite soil"],
["What is the capital of Karnataka?","Bengaluru","Mysuru","Mangaluru","Hubli"],
["Which Indian state has the Sundarbans?","West Bengal","Odisha","Assam","Kerala"]],
normal: [
["Which Act of 1858 transferred power from the East India Company to the Crown?","Government of India Act, 1858","Regulating Act","Pitt's India Act","Charter Act, 1833"],
["Who led the Revolt of 1857 in Jhansi?","Rani Lakshmibai","Begum Hazrat Mahal","Tantia Tope","Nana Sahib"],
["What is the minimum age to become a member of the Lok Sabha?","25 years","21 years","30 years","35 years"],
["Which type of resource is petroleum?","Non-renewable","Renewable","Inexhaustible","Biotic only"],
["Who founded the Indian National Congress in 1885 (with others)?","A.O. Hume","Dadabhai Naoroji","Gandhi","Lokmanya Tilak"],
["What is the main purpose of the Right to Information (RTI) Act?","Transparency in governance","Banning protests","Taxing citizens","Controlling media"],
["Which type of agriculture is practised in Punjab and Haryana mainly for wheat?","Commercial farming","Shifting cultivation","Subsistence farming","Nomadic herding"],
["Who gave the slogan 'Swaraj is my birthright'?","Bal Gangadhar Tilak","Gandhi","Gokhale","Nehru"],
["The Supreme Court of India is located in?","New Delhi","Mumbai","Allahabad","Kolkata"]],
hard: [
["Which Governor-General introduced the Permanent Settlement in 1793?","Lord Cornwallis","Lord Wellesley","Lord Hastings","Lord Bentinck"],
["Which Act introduced the system of dyarchy in provinces?","Government of India Act, 1919","Government of India Act, 1935","Indian Councils Act, 1909","Morley–Minto Reforms"],
["Which case established the 'basic structure' doctrine of the Constitution?","Kesavananda Bharati case","Golaknath case","Minerva Mills case","Maneka Gandhi case"],
["Which Directive Principle promotes a Uniform Civil Code?","Article 44","Article 40","Article 48","Article 51"],
["Who proposed the Cabinet Mission Plan in 1946?","Three British ministers","Lord Wavell alone","Jinnah","Gandhi"],
["Which is the oldest fold mountain range in India?","Aravallis","Himalayas","Western Ghats","Vindhyas"],
["Which UN body is responsible for international peace and security?","Security Council","General Assembly","ECOSOC","International Court of Justice"],
["Under which Governor-General was Sati abolished in 1829?","Lord William Bentinck","Lord Cornwallis","Lord Dalhousie","Lord Canning"],
["Which of these was a major cause of the Revolt of 1857?","Greased cartridges of the Enfield rifle","Rowlatt Act","Salt tax","Simon Commission"]]
},
english: {
easy: [
["Which sentence is correct?","He has finished his work.","He have finished his work.","He finish his work.","He finishing his work."],
["What is the plural of 'potato'?","Potatoes","Potatos","Potatoe","Potatoies"],
["What is a synonym of 'enormous'?","Huge","Tiny","Narrow","Calm"],
["Which part of speech is 'quickly'?","Adverb","Adjective","Noun","Verb"],
["Choose the correct form: I ___ my homework before dinner.","finished","finish","finishing","finishes"],
["What is the opposite of 'accept'?","Reject","Receive","Take","Agree"],
["Which word is spelt correctly?","Accommodation","Acommodation","Accomodation","Acommodasion"],
["Which one is a proper noun?","Ganga","river","water","stream"]],
normal: [
["Choose the right option: 'She is ___ best student in the class.'","the","a","an","no article"],
["Identify the type of sentence: 'Close the door.'","Imperative","Declarative","Interrogative","Exclamatory"],
["What is the meaning of 'procrastinate'?","Delay doing something","Complete quickly","Plan carefully","Forget completely"],
["Choose the correct passive: 'The chef cooks the meal.'","The meal is cooked by the chef.","The meal was cooked by the chef.","The meal cooks the chef.","The meal is cooking by the chef."],
["Which is a simile?","As busy as a bee","Time is money","The wind sang","Life is a stage"],
["Find the error: 'He don't like apples.'","don't","He","like","apples"],
["Which word is an antonym of 'optimistic'?","Pessimistic","Hopeful","Cheerful","Confident"],
["What is the plural of 'bacterium'?","Bacteria","Bacteriums","Bacterias","Bacteriae"],
["Which punctuation mark is used to show possession?","Apostrophe","Colon","Semicolon","Hyphen"]],
hard: [
["Choose the correct subjunctive: 'I wish I ___ taller.'","were","was","am","be"],
["What is the figure of speech: 'The classroom was a zoo.'","Metaphor","Simile","Personification","Irony"],
["Which word means 'fear of heights'?","Acrophobia","Claustrophobia","Hydrophobia","Xenophobia"],
["Choose the correct sentence.","Each of the students has a book.","Each of the students have a book.","Each of the student has a book.","Each students has a book."],
["What does 'ubiquitous' mean?","Present everywhere","Very rare","Extremely old","Very noisy"],
["Which is the correct use of 'whom'?","To whom did you speak?","Whom is calling?","Whom went there?","Whom are you?"],
["Identify the grammatical error: 'The group of boys are playing.'","are (should be is)","group","playing","boys"],
["What is the meaning of 'serendipity'?","Happy accident","Great sadness","Careful planning","Hard work"],
["Which is a palindrome?","Level","Plane","Table","Ocean"]]
},
computer: {
easy: [
["Which key is used to refresh a web page?","F5","F1","F12","F10"],
["What is a database?","An organised collection of data","A type of virus","A keyboard","A printer"],
["Which shortcut closes the active window?","Alt + F4","Ctrl + F4 only","Alt + F1","Ctrl + Q only"],
["What does 'WWW' stand for?","World Wide Web","World Web Wide","Wide World Web","Web World Wide"],
["Which of these is a spreadsheet software?","MS Excel","MS Word","Paint","VLC"],
["Which device connects a computer to the Internet?","Modem","Scanner","Webcam","Speaker"],
["What is a hyperlink?","A clickable reference to another page","A type of printer","A malware","A cable"],
["What is cyberbullying?","Harassing someone online","Playing online games","Chatting with family","Shopping online"]],
normal: [
["Which function counts numeric cells in Excel?","COUNT","SUM","AVG","TOTAL"],
["What is the output of print(10 // 3) in Python?","3","3.33","4","1"],
["Which tag creates a hyperlink in HTML?","<a>","<p>","<img>","<h1>"],
["What is the binary equivalent of decimal 12?","1100","1010","1001","1110"],
["What is a primary key in a database?","A unique identifier for each record","A password","A table name","A column heading"],
["Which of these is a cloud storage service?","Google Drive","MS Paint","Notepad","VLC"],
["Which part of an IP address identifies a device on a network?","Host ID","Port number","Domain extension","Subnet name"],
["What does the 'for' loop do?","Repeats a block of code","Stops a program","Stores data","Prints a file"],
["Which of these is a network topology?","Star","Square","Circle only","Triangle"]],
hard: [
["What is the output of: print(len('hello world'))?","11","10","12","9"],
["What is the next step of a typical algorithm after 'Input'?","Process","Output","Stop","Compile"],
["Which SQL clause filters rows?","WHERE","ORDER BY","GROUP BY","SELECT"],
["Which gate gives output 1 if inputs are different?","XOR","AND","NAND","NOR"],
["What is the full form of GUI?","Graphical User Interface","General User Input","Graphic Unit Interface","Global User Interface"],
["The complement of binary 1010 (bitwise NOT, 4-bit) is?","0101","1111","0000","1001"],
["Which sorting algorithm repeatedly swaps adjacent elements?","Bubble sort","Merge sort","Quick sort","Heap sort"],
["Which Python data type is immutable?","Tuple","List","Dictionary","Set"],
["What is the purpose of 'encryption'?","To secure data by encoding it","To delete data","To compress images","To speed up Internet"]]
},
gk: {
easy: [
["Who was the first Prime Minister of India?","Jawaharlal Nehru","Indira Gandhi","Lal Bahadur Shastri","Morarji Desai"],
["Which planet is called the Earth's twin?","Venus","Mars","Mercury","Neptune"],
["Which is the largest democracy in the world?","India","USA","Russia","Brazil"],
["Who invented the telephone?","Alexander Graham Bell","Thomas Edison","Marconi","Newton"],
["Which is the national animal of Australia?","Kangaroo","Koala","Emu","Wombat"],
["Which is the longest river in Africa?","Nile","Congo","Niger","Zambezi"],
["Which is the capital of the USA?","Washington, D.C.","New York","Los Angeles","Chicago"],
["Which festival is celebrated with kites on Makar Sankranti in Gujarat?","Uttarayan","Onam","Bihu","Lohri"]],
normal: [
["Who won the FIFA World Cup in 2022?","Argentina","France","Brazil","Germany"],
["Which Indian is called the 'Flying Sikh'?","Milkha Singh","Dhyan Chand","P.T. Usha","Kapil Dev"],
["Which organisation is responsible for India's space programme?","ISRO","DRDO","BARC","HAL"],
["Who wrote 'Discovery of India'?","Jawaharlal Nehru","Gandhi","Tagore","Premchand"],
["Which is the smallest bird in the world?","Bee hummingbird","Sparrow","Kiwi","Wren"],
["What is the capital of Egypt?","Cairo","Alexandria","Giza","Luxor"],
["Which gas is essential for combustion?","Oxygen","Nitrogen","Argon","Neon"],
["Who developed the theory of relativity?","Albert Einstein","Isaac Newton","Stephen Hawking","Niels Bohr"],
["Which Indian city is known for the Meenakshi Temple?","Madurai","Chennai","Tirupati","Thanjavur"]],
hard: [
["Which Indian physicist is known for Bose–Einstein statistics?","Satyendra Nath Bose","C.V. Raman","Meghnad Saha","Homi Bhabha"],
["Who was the first Asian to win a Nobel Prize in Literature?","Rabindranath Tagore","Kenzaburo Oe","Pearl Buck","Yasunari Kawabata"],
["Which country is the largest producer of coffee?","Brazil","Colombia","Vietnam","Ethiopia"],
["Which city is known as the 'Cradle of Democracy'?","Athens","Rome","Paris","London"],
["Which organisation published the 'Human Development Index'?","UNDP","IMF","World Bank","WTO"],
["What is the SI unit of luminous intensity?","Candela","Lumen","Lux","Watt"],
["The Montreal Protocol is related to?","Ozone layer protection","Nuclear tests","Trade","Biodiversity"],
["Which Indian state first implemented Panchayati Raj in 1959?","Rajasthan","Gujarat","Bihar","Tamil Nadu"]]
}
});

addBank(9, {
maths: {
easy: [
["Which of these is an irrational number?","√2","0.25","3/4","−5"],
["What is the value of (x + y)² when x = 3 and y = 2?","25","13","10","36"],
["Factorise: x² + 5x + 6","(x + 2)(x + 3)","(x + 1)(x + 6)","(x − 2)(x − 3)","(x + 5)(x + 1)"],
["What is the sum of angles on a straight line?","180°","90°","360°","270°"],
["The degree of the polynomial 3x⁴ + 2x² − 7 is?","4","2","3","7"],
["What is the area of a triangle with sides forming a right angle of 6 cm and 8 cm?","24 sq cm","48 sq cm","14 sq cm","30 sq cm"],
["Point (−3, 4) lies in which quadrant?","Second","First","Third","Fourth"],
["What is the curved surface area formula of a cylinder?","2πrh","πr²h","πrl","4πr²"]],
normal: [
["Find the value of 49^(1/2) × 8^(1/3).","14","28","7","56"],
["If a polynomial p(x) = x² − 5x + 6, find p(2).","0","6","−6","2"],
["Each exterior angle of a regular polygon is 30°. How many sides does it have?","12","10","8","6"],
["What is the volume of a sphere of radius 6 cm in terms of π?","288π cm³","144π cm³","216π cm³","72π cm³"],
["Find the mean of 12, 15, 18, 21, 24.","18","15","20","21"],
["Rationalise: 1/(√3 + √2)","√3 − √2","√3 + √2","1/5","√6"],
["The linear equation 2x + 3y = 12 passes through which point?","(3, 2)","(1, 1)","(4, 1)","(2, 2)"],
["The sum of the angles of a triangle is?","180°","270°","360°","90°"],
["The diagonals of a rhombus are 10 cm and 24 cm. What is its side?","13 cm","17 cm","12 cm","26 cm"]],
hard: [
["If x + y = 10 and xy = 21, find x² + y².","58","79","100","42"],
["Find the sum of the first 25 odd natural numbers.","625","325","675","600"],
["If α and β are roots of x² − 6x + 8 = 0, find α³ + β³.","72","36","48","216"],
["In how many ways can the letters of the word 'LEVEL' be arranged?","30","60","120","24"],
["What is the value of tan 60° × cos 30° × sin 90°?","3/2","√3","1","√3/2"],
["What is the remainder when x³ − 3x² + 2x − 5 is divided by (x − 2)?","−5","5","0","−1"],
["The mean of five numbers is 20. If one number is removed, the mean is 18. What number was removed?","28","20","38","25"],
["Find the HCF of 408 and 1032 using Euclid's algorithm.","24","12","8","48"],
["Total surface area of a hemisphere of radius 7 cm (π = 22/7)?","462 sq cm","308 sq cm","154 sq cm","616 sq cm"]]
},
science: {
easy: [
["What is the SI unit of velocity?","m/s","m/s²","N","J"],
["What is the formula for density?","Mass / Volume","Volume / Mass","Mass × Volume","Force / Area"],
["Which particle is negatively charged?","Electron","Proton","Neutron","Nucleus"],
["Which is the basic unit of life?","Cell","Atom","Molecule","Organ"],
["What is Newton's first law also called?","Law of inertia","Law of gravitation","Law of action-reaction","Law of motion"],
["Which gas is evolved in photosynthesis?","Oxygen","Carbon dioxide","Nitrogen","Methane"],
["Atoms of the same element with different mass numbers are called?","Isotopes","Isobars","Isomers","Ions"],
["The SI unit of work is?","Joule","Newton","Watt","Pascal"]],
normal: [
["A car accelerates from 0 to 20 m/s in 5 s. What is its acceleration?","4 m/s²","100 m/s²","0.25 m/s²","15 m/s²"],
["What is the atomic mass of carbon-12?","12 u","6 u","14 u","24 u"],
["Which organelle is the 'kitchen of the cell'?","Chloroplast","Mitochondria","Golgi body","Lysosome"],
["What is the SI unit of pressure?","Pascal","Newton","Bar","Torr"],
["Which tissue connects muscles to bones?","Tendon","Ligament","Cartilage","Nerve"],
["The mass of a body is 5 kg. What is its weight on Earth (g = 10 m/s²)?","50 N","5 N","0.5 N","500 N"],
["What is the chemical formula of sulphuric acid?","H₂SO₄","HCl","HNO₃","H₃PO₄"],
["How many valence electrons does oxygen have?","6","8","2","4"],
["What is the kinetic energy of a 2 kg object moving at 3 m/s?","9 J","6 J","18 J","3 J"]],
hard: [
["A body of mass 4 kg is moving with velocity 5 m/s. What is its momentum?","20 kg·m/s","9 kg·m/s","1.25 kg·m/s","10 kg·m/s"],
["Which law states that the pressure of a gas is inversely proportional to its volume at constant temperature?","Boyle's law","Charles's law","Gay-Lussac's law","Avogadro's law"],
["Calculate the number of moles in 22 g of CO₂ (C = 12, O = 16).","0.5 mol","1 mol","2 mol","0.25 mol"],
["Which cell division produces gametes?","Meiosis","Mitosis","Binary fission","Budding"],
["What is the work done by a force of 20 N moving an object 4 m at 60° to the force?","40 J","80 J","69.3 J","20 J"],
["What is the number of neutrons in ²³₁₁Na?","12","11","23","34"],
["A stone is dropped from a height of 80 m. How long does it take to hit the ground (g = 10 m/s²)?","4 s","8 s","2 s","16 s"],
["Which chemical reaction is: CaCO₃ → CaO + CO₂?","Thermal decomposition","Combination","Displacement","Neutralisation"],
["Which law relates the force between two charges to the distance between them?","Coulomb's law","Ohm's law","Faraday's law","Lenz's law"]]
},
sst: {
easy: [
["Who was the first Prime Minister of India?","Jawaharlal Nehru","Sardar Patel","Rajendra Prasad","Morarji Desai"],
["Which revolution started in France in 1789?","French Revolution","Russian Revolution","Industrial Revolution","American Revolution"],
["Which is the longest river in the world (commonly cited)?","Nile","Ganga","Yangtze","Mississippi"],
["Which Article of the Constitution deals with the Right to Equality?","Article 14","Article 21","Article 32","Article 25"],
["Which line is the 0° longitude?","Prime Meridian","Equator","Tropic of Cancer","Arctic Circle"],
["Who was the leader of the Russian Revolution of 1917?","Lenin","Stalin","Trotsky","Marx"],
["What is the capital of Gujarat?","Gandhinagar","Ahmedabad","Surat","Vadodara"],
["Which sector includes agriculture?","Primary sector","Secondary sector","Tertiary sector","Quaternary sector"]],
normal: [
["Who wrote 'The Communist Manifesto'?","Karl Marx and Friedrich Engels","Lenin","Adam Smith","Rousseau"],
["Which treaty ended the First World War?","Treaty of Versailles","Treaty of Paris","Treaty of Vienna","Treaty of Tilsit"],
["Which dam is built on the river Narmada?","Sardar Sarovar Dam","Bhakra Dam","Tehri Dam","Hirakud Dam"],
["What is the term for rule by the people?","Democracy","Monarchy","Oligarchy","Theocracy"],
["Who led the Salt March of 1930?","Mahatma Gandhi","Jawaharlal Nehru","Subhas Bose","Bhagat Singh"],
["What type of vegetation is found in the Thar Desert?","Thorny bushes","Evergreen forests","Mangroves","Alpine meadows"],
["What does 'poverty line' measure?","Minimum income/consumption needed to live","Maximum income","Average income","Total tax paid"],
["Which Indian state has the highest forest cover by area?","Madhya Pradesh","Kerala","Assam","Odisha"],
["Who was the German dictator during World War II?","Adolf Hitler","Mussolini","Franco","Stalin"]],
hard: [
["Which Act of 1919 is also known as the Montagu–Chelmsford Reforms?","Government of India Act, 1919","Indian Councils Act, 1909","Rowlatt Act","Regulating Act"],
["Which German unification was led by Otto von Bismarck in?","1871","1848","1815","1890"],
["Which year did the Great Depression begin?","1929","1914","1939","1919"],
["Which Amendment is called the 'Mini-Constitution' of India?","42nd Amendment","44th Amendment","73rd Amendment","1st Amendment"],
["The 'Right to Constitutional Remedies' is under which Article?","Article 32","Article 21","Article 19","Article 14"],
["Which Indian leader wrote 'Hind Swaraj'?","Mahatma Gandhi","Bal Gangadhar Tilak","Jawaharlal Nehru","B.R. Ambedkar"],
["Which sector contributes the most to India's GDP now?","Services (tertiary) sector","Agriculture","Manufacturing","Mining"],
["What is the economic term for a sustained increase in the general price level?","Inflation","Deflation","Recession","Stagflation"],
["Which river is known as the 'Sorrow of Bengal'?","Damodar","Hooghly","Kosi","Mahanadi"]]
},
computer: {
easy: [
["What does HTML stand for?","HyperText Markup Language","High Text Machine Language","Hyper Tool Making Language","Home Text Mark Language"],
["Which is a high-level programming language?","Python","Binary","Assembly","Machine code"],
["What is the full form of IP?","Internet Protocol","Internal Program","Input Process","Interface Port"],
["What is a variable in programming?","A named storage location","A fixed number only","A type of loop","A compiler"],
["Which operator is used for addition in Python?","+","&","%","//"],
["What does RAM stand for?","Random Access Memory","Read Access Memory","Run Active Memory","Rapid Application Memory"],
["Which of these is an input device?","Scanner","Projector","Printer","Speaker"],
["What is the default file extension of a Python file?",".py",".java",".cpp",".html"]],
normal: [
["What is the output of print(7 % 3) in Python?","1","2","0","3"],
["Which tag in HTML is used for the largest heading?","<h1>","<h6>","<head>","<title>"],
["What is the binary of decimal 25?","11001","10101","11010","10011"],
["Which SQL command removes a table?","DROP","DELETE","REMOVE","CLEAR"],
["Which of these is a relational database?","MySQL","MS Paint","Chrome","Notepad"],
["Which keyword defines a function in Python?","def","func","function","define"],
["What is the purpose of a firewall?","Blocks unauthorised network access","Speeds up Internet","Stores data","Prints documents"],
["What is the output of print(type(3.5))?","<class 'float'>","<class 'int'>","<class 'str'>","<class 'double'>"],
["Which is a networking device that forwards data between networks?","Router","Scanner","Webcam","Joystick"]],
hard: [
["What is the output of: print([1,2,3][::-1]) in Python?","[3, 2, 1]","[1, 2, 3]","[3, 1]","Error"],
["What is the time complexity of bubble sort in the worst case?","O(n²)","O(n)","O(log n)","O(n log n)"],
["How many bits are in an IPv4 address?","32","64","128","16"],
["Which of the following is NOT a primary key property?","Allows duplicate values","Unique","Not null","Identifies a record"],
["Convert binary 110110 to decimal.","54","52","56","48"],
["Which data structure is used in recursion internally?","Stack","Queue","Heap","Graph"],
["Which sorting algorithm has the best average time complexity among these?","Merge sort","Bubble sort","Selection sort","Insertion sort"],
["Which type of attack floods a server with traffic?","DDoS","Phishing","Spoofing","Keylogging"],
["What is the output of: print(2 + 3 * 4)?","14","20","24","10"]]
},
gk: {
easy: [
["Who is known as the Missile Man of India?","A.P.J. Abdul Kalam","Homi Bhabha","Vikram Sarabhai","C.V. Raman"],
["What is the capital of Australia?","Canberra","Sydney","Melbourne","Perth"],
["Which Indian city is called the 'City of Lakes'?","Udaipur","Jaipur","Jodhpur","Agra"],
["Who was the first woman to climb Mount Everest from India?","Bachendri Pal","Santosh Yadav","Arunima Sinha","Premlata Agarwal"],
["Which organ produces insulin?","Pancreas","Liver","Kidney","Stomach"],
["Which is the largest planet in the solar system?","Jupiter","Saturn","Uranus","Neptune"],
["Who was the first Indian woman Prime Minister?","Indira Gandhi","Pratibha Patil","Sarojini Naidu","Sonia Gandhi"],
["Which country hosted the 2016 Summer Olympics?","Brazil","Japan","China","UK"]],
normal: [
["Which Indian scientist is known as the 'Father of the Indian Space Programme'?","Vikram Sarabhai","A.P.J. Abdul Kalam","Satish Dhawan","Homi Bhabha"],
["Which country is known as the 'Land of Thunder Dragon'?","Bhutan","Nepal","Myanmar","Sri Lanka"],
["Which Indian was the first to win a Nobel Prize in Physics?","C.V. Raman","S. Chandrasekhar","Satyendra Bose","Homi Bhabha"],
["Who founded Microsoft?","Bill Gates and Paul Allen","Steve Jobs","Mark Zuckerberg","Jeff Bezos"],
["Which is the national currency of Japan?","Yen","Won","Yuan","Baht"],
["Which Indian classical dance originated in Tamil Nadu?","Bharatanatyam","Kathak","Odissi","Manipuri"],
["Which is the largest hot desert in the world?","Sahara","Gobi","Arabian","Kalahari"],
["Who co-founded Apple Inc. with Steve Wozniak?","Steve Jobs","Elon Musk","Larry Page","Jack Ma"],
["Which treaty founded the European Union (1992)?","Maastricht Treaty","Treaty of Rome","Treaty of Lisbon","Treaty of Paris"]],
hard: [
["Which Indian chess player became World Champion in 2024 at age 18?","D. Gukesh","Praggnanandhaa","Viswanathan Anand","Arjun Erigaisi"],
["Which Indian mathematician is famous for the Ramanujan number 1729?","Srinivasa Ramanujan","Aryabhata","Bhaskara","Harish-Chandra"],
["Which space telescope was launched in 2021 as the successor to Hubble?","James Webb Space Telescope","Kepler","Spitzer","Chandra"],
["Who discovered the electron?","J.J. Thomson","Rutherford","Bohr","Chadwick"],
["Which Indian city hosts the headquarters of ISRO?","Bengaluru","Hyderabad","Thiruvananthapuram","Chennai"],
["Which Indian received the Bharat Ratna in 2024 alongside others like L.K. Advani?","Karpoori Thakur","Mother Teresa","Kishore Kumar","Dhirubhai Ambani"],
["What is the capital of Kazakhstan?","Astana","Almaty","Tashkent","Bishkek"],
["Which scientist proposed the 'uncertainty principle'?","Werner Heisenberg","Max Planck","Erwin Schrödinger","Niels Bohr"],
["Which is the world's largest coral reef system?","Great Barrier Reef","Belize Barrier Reef","Red Sea Reef","Florida Reef"]]
}
});

addBank(10, {
maths: {
easy: [
["Find the roots of x² − 5x + 6 = 0.","2 and 3","−2 and −3","1 and 6","−1 and −6"],
["What is the 10th term of the AP 2, 5, 8, …?","29","30","27","32"],
["What is the value of sin 30°?","1/2","√3/2","1","0"],
["What is the distance between (0, 0) and (3, 4)?","5","7","12","1"],
["What is the probability of getting an even number when a die is thrown?","1/2","1/3","1/6","2/3"],
["The HCF of 12 and 18 is?","6","3","36","9"],
["The discriminant of x² + 4x + 4 = 0 is?","0","16","8","−4"],
["What is the volume of a cube of side 5 cm?","125 cm³","25 cm³","75 cm³","150 cm³"]],
normal: [
["Find the sum of the first 20 terms of the AP 5, 9, 13, …","860","880","800","840"],
["If sin θ = 5/13, what is tan θ?","5/12","12/5","13/12","12/13"],
["The roots of the equation 2x² − 7x + 3 = 0 are?","3 and 1/2","−3 and −1/2","7 and 3","2 and 3/2"],
["What is the midpoint of the line joining (2, 3) and (8, 11)?","(5, 7)","(10, 14)","(6, 8)","(3, 4)"],
["A card is drawn from a pack of 52 cards. What is the probability of getting a king?","1/13","1/52","4/13","1/4"],
["What is the curved surface area of a cone with radius 7 cm and slant height 10 cm (π = 22/7)?","220 sq cm","154 sq cm","440 sq cm","70 sq cm"],
["Find the value of cos²θ + sin²θ.","1","0","2","cos 2θ"],
["The LCM of 12 and 18 is?","36","6","72","216"],
["Which of these is a rational number?","0.3333…","√3","π","√5"]],
hard: [
["If the sum of the roots of x² − (k + 2)x + 9 = 0 is 6 and the product is 9, what is k?","4","2","6","−4"],
["The sum of the first n natural numbers is 210. Find n.","20","21","19","15"],
["Find the value of (sin 45° + cos 45°)².","2","1","√2","1/2"],
["The point dividing (1, 2) and (7, 8) in the ratio 1:2 internally is?","(3, 4)","(5, 6)","(4, 5)","(2, 3)"],
["A tower casts a shadow 30 m long when the Sun's elevation is 60°. Its height (in m) is?","30√3","30/√3","60","15"],
["The ratio of areas of two similar triangles is 4:9. What is the ratio of their sides?","2:3","4:9","16:81","3:2"],
["Find the value of k for which x² + kx + 16 = 0 has equal roots (k > 0).","8","4","16","2"],
["In how many ways can 5 people sit around a circular table?","24","120","60","12"],
["What is the 100th term of the sequence 1, 3, 5, 7, …?","199","200","201","197"]]
},
science: {
easy: [
["What is the SI unit of resistance?","Ohm","Volt","Ampere","Watt"],
["What is the pH of a neutral solution?","7","0","14","1"],
["Which gas is released when an acid reacts with a metal?","Hydrogen","Oxygen","Carbon dioxide","Nitrogen"],
["Which lens is used in a magnifying glass?","Convex lens","Concave lens","Plane lens","Cylindrical lens"],
["Which hormone is secreted by the thyroid gland?","Thyroxine","Insulin","Adrenaline","Oestrogen"],
["Which is the functional unit of the kidney?","Nephron","Neuron","Alveolus","Villus"],
["What is the chemical formula of baking soda?","NaHCO₃","Na₂CO₃","NaCl","NaOH"],
["Which colour of light bends the most when passing through a prism?","Violet","Red","Green","Yellow"]],
normal: [
["Which law gives the relationship V = IR?","Ohm's law","Joule's law","Faraday's law","Coulomb's law"],
["What is the focal length of a concave mirror of radius of curvature 20 cm?","10 cm","20 cm","40 cm","5 cm"],
["Which of these is an alkali?","NaOH","HCl","H₂SO₄","HNO₃"],
["The heat produced in a resistor is given by?","I²Rt","IRt only","V/R","IV/t"],
["Which gas is released during respiration in humans?","Carbon dioxide","Oxygen","Nitrogen","Hydrogen"],
["How many pairs of chromosomes are in humans?","23","46","22","24"],
["Which metal is the most reactive among these?","Potassium","Zinc","Iron","Copper"],
["What is the SI unit of magnetic field?","Tesla","Weber","Henry","Gauss"],
["What is the process by which plants lose water as vapour?","Transpiration","Respiration","Germination","Excretion"]],
hard: [
["Three resistors of 2 Ω, 3 Ω and 6 Ω are connected in parallel. What is the equivalent resistance?","1 Ω","11 Ω","2 Ω","6 Ω"],
["An object is placed 30 cm from a concave mirror of focal length 15 cm. Where is the image formed?","At 30 cm (real, inverted)","At 15 cm","At infinity","At 60 cm"],
["What is the molecular formula of ethanol?","C₂H₅OH","CH₃OH","C₂H₄","C₃H₇OH"],
["Which reaction is: CH₄ + 2O₂ → CO₂ + 2H₂O?","Combustion","Hydrogenation","Polymerisation","Saponification"],
["What is the power of a lens of focal length 50 cm?","+2 D","+0.5 D","+50 D","+5 D"],
["Which type of inheritance does Mendel's monohybrid cross F₂ phenotypic ratio show?","3 : 1","1 : 1","9 : 3 : 3 : 1","1 : 2 : 1"],
["What is the IUPAC name of CH₃–CH₂–CH₂–OH?","Propan-1-ol","Propanol-2","Butan-1-ol","Ethanol"],
["The refractive index of glass is 1.5. The speed of light in glass is (c = 3×10⁸ m/s)?","2 × 10⁸ m/s","4.5 × 10⁸ m/s","1.5 × 10⁸ m/s","3 × 10⁸ m/s"],
["Which functional group is present in carboxylic acids?","–COOH","–OH","–CHO","–CO–"]]
},
sst: {
easy: [
["Who is called the 'Iron Man of India'?","Sardar Vallabhbhai Patel","Jawaharlal Nehru","Subhas Bose","Lal Bahadur Shastri"],
["In which year did India gain independence?","1947","1950","1942","1935"],
["Which movement was launched in 1942?","Quit India Movement","Non-Cooperation Movement","Civil Disobedience Movement","Khilafat Movement"],
["Which is the largest state in India by population?","Uttar Pradesh","Bihar","Maharashtra","West Bengal"],
["Which institution conducts elections in India?","Election Commission of India","Supreme Court","Parliament","NITI Aayog"],
["Which sector is called the 'service sector'?","Tertiary sector","Primary sector","Secondary sector","Public sector"],
["The Bhakra Nangal Dam is on which river?","Sutlej","Ganga","Yamuna","Beas"],
["Which party system exists in India?","Multi-party system","One-party system","Two-party system","No party system"]],
normal: [
["Who was the first woman President of the Indian National Congress?","Annie Besant","Sarojini Naidu","Indira Gandhi","Sucheta Kripalani"],
["The Rowlatt Act was passed in?","1919","1905","1930","1942"],
["Which Indian leader formed the Swaraj Party in 1923?","C.R. Das and Motilal Nehru","Gandhi","Tilak","Gokhale"],
["What is the minimum age to vote in India?","18 years","21 years","25 years","16 years"],
["Which is the largest producer of rice in the world?","China","India","Thailand","Vietnam"],
["Which of India's Five-Year Plans was based on the Mahalanobis model?","Second Five-Year Plan","First Five-Year Plan","Third Five-Year Plan","Fifth Five-Year Plan"],
["Which of these is a Fundamental Duty?","To protect the environment","To pay a fixed tax","To join the army","To vote in every election"],
["Which of the following is a non-tax revenue of government?","Fees and fines","GST","Income tax","Customs duty"],
["Which satyagraha was Gandhiji's first in India (1917)?","Champaran Satyagraha","Kheda Satyagraha","Ahmedabad Mill Strike","Bardoli Satyagraha"]],
hard: [
["Which Article of the Constitution allows the President to declare a National Emergency?","Article 352","Article 356","Article 360","Article 370"],
["Which committee recommended the three-tier Panchayati Raj system in 1957?","Balwant Rai Mehta Committee","Ashok Mehta Committee","Sarkaria Commission","Kothari Commission"],
["Which Indian economist introduced the concept of 'Human Development' alongside Mahbub ul Haq?","Amartya Sen","Manmohan Singh","Raghuram Rajan","Jagdish Bhagwati"],
["Which year did India begin economic liberalisation?","1991","1980","1969","2001"],
["Which Indian state has the highest sex ratio (as per Census 2011)?","Kerala","Goa","Tamil Nadu","Punjab"],
["What does 'GST' replace in India?","Multiple indirect taxes","Income tax","Corporate tax","Property tax"],
["The Kheda Satyagraha (1918) was related to?","Land revenue payment during famine","Salt tax","Indigo cultivation","Mill workers' wages"],
["Which commission looked at Centre–State relations in India (1983)?","Sarkaria Commission","Mandal Commission","Kothari Commission","Punchhi Commission"],
["Which one of the following is a measure of income inequality?","Gini coefficient","GDP","CPI","Repo rate"]]
},
computer: {
easy: [
["What is the output of print(5 + 3 * 2) in Python?","11","16","13","10"],
["What does CSS stand for?","Cascading Style Sheets","Computer Style System","Creative Style Sheets","Colorful Style Syntax"],
["Which language is used to structure web pages?","HTML","Python","SQL","C"],
["Which of these is a loop in Python?","while","if","def","import"],
["What is the full form of SQL?","Structured Query Language","Simple Query List","System Query Logic","Sequential Query Language"],
["What is the binary of decimal 8?","1000","0100","1100","1010"],
["Which device connects multiple computers in a LAN?","Switch","Monitor","Printer","Scanner"],
["Which protocol is used for secure websites?","HTTPS","HTTP","FTP","SMTP"]],
normal: [
["What does the Python function range(1, 5) generate?","1, 2, 3, 4","1, 2, 3, 4, 5","0, 1, 2, 3, 4","2, 3, 4, 5"],
["What is the hexadecimal for decimal 26?","1A","1B","2A","A1"],
["Which SQL clause sorts the result set?","ORDER BY","GROUP BY","WHERE","HAVING"],
["What is an 'API'?","Application Programming Interface","Advanced Program Input","Applied Process Integration","Auto Program Instruction"],
["Which logic gate is represented by the expression A + B?","OR","AND","NOT","XOR"],
["Which of these is NOT a programming paradigm?","Photographic","Object-oriented","Procedural","Functional"],
["What is the output of print('abc'.upper())?","ABC","abc","Abc","aBC"],
["Which memory is fastest?","Cache memory","RAM","Hard disk","SSD"],
["What is 'machine learning'?","Computers learning patterns from data","Typing on a keyboard","Repairing machines","Printing documents"]],
hard: [
["What is the time complexity of searching in a balanced binary search tree?","O(log n)","O(n)","O(1)","O(n²)"],
["Which of these is a public-key cryptography algorithm?","RSA","AES","DES","MD5"],
["What is the output of: print(10 > 5 and 3 < 2)?","False","True","Error","None"],
["Which normal form removes partial dependencies?","Second Normal Form (2NF)","First Normal Form","Third Normal Form","BCNF"],
["What is the result of 1011₂ + 110₂ in decimal?","17","15","16","13"],
["Which data structure is used for BFS traversal?","Queue","Stack","Heap","Array only"],
["Which command is used to create a new branch in Git?","git branch","git commit","git push","git init"],
["What does 'ACID' stand for in databases?","Atomicity, Consistency, Isolation, Durability","Access, Control, Integrity, Data","Atomic, Complete, Indexed, Direct","Accuracy, Consistency, Integrity, Delay"],
["What is the worst-case time complexity of quicksort?","O(n²)","O(n log n)","O(n)","O(log n)"]]
},
gk: {
easy: [
["Which is the national bird of India?","Peacock","Eagle","Swan","Crow"],
["Which is the largest continent?","Asia","Africa","Europe","North America"],
["Who wrote 'Wings of Fire'?","A.P.J. Abdul Kalam","R.K. Narayan","Ruskin Bond","Chetan Bhagat"],
["Which planet is known as the Red Planet?","Mars","Venus","Jupiter","Mercury"],
["Which is the smallest ocean?","Arctic Ocean","Indian Ocean","Atlantic Ocean","Pacific Ocean"],
["Who founded the Sikh Khalsa Panth in 1699?","Guru Gobind Singh","Guru Nanak","Guru Arjan","Guru Hargobind"],
["Which Indian state is called the 'Land of the Rising Sun'?","Arunachal Pradesh","Sikkim","Assam","Nagaland"]],
normal: [
["Who won the Nobel Peace Prize in 2014 along with Malala Yousafzai?","Kailash Satyarthi","Muhammad Yunus","Amartya Sen","Mother Teresa"],
["Which Indian state has the longest coastline?","Gujarat","Kerala","Tamil Nadu","Odisha"],
["Which Indian city is known as the 'Manchester of India'?","Ahmedabad","Surat","Kanpur","Mumbai"],
["Which scientist is known as the father of modern physics?","Albert Einstein","Isaac Newton","Galileo","Max Planck"],
["Which country is the largest producer of oil in the world (recent)?","USA","Saudi Arabia","Russia","Iran"],
["Who wrote 'Pride and Prejudice'?","Jane Austen","Charlotte Brontë","Emily Dickinson","Virginia Woolf"],
["Which year was the Chandrayaan-3 mission successful (soft landing)?","2023","2019","2008","2021"],
["Which Indian city hosted the G20 Summit in 2023?","New Delhi","Mumbai","Bengaluru","Hyderabad"],
["Which Indian ruler built the Grand Trunk Road?","Sher Shah Suri","Akbar","Ashoka","Shah Jahan"]],
hard: [
["Which scientist developed the first polio vaccine?","Jonas Salk","Louis Pasteur","Edward Jenner","Alexander Fleming"],
["Which metal has the highest melting point?","Tungsten","Iron","Platinum","Titanium"],
["Which Indian was the first Asian to win the Nobel Prize in Physics?","C.V. Raman","S. Chandrasekhar","J.C. Bose","Homi Bhabha"],
["Who proposed the heliocentric model of the solar system?","Nicolaus Copernicus","Ptolemy","Galileo","Kepler"],
["The 'Treaty of Tordesillas' divided the New World between?","Spain and Portugal","England and France","Spain and England","Portugal and Netherlands"],
["Which Indian-origin scientist won the 1983 Nobel Prize in Physics?","S. Chandrasekhar","Hargobind Khorana","Venkatraman Ramakrishnan","Abhijit Banerjee"],
["Which element is named after the creator of the periodic table?","Mendelevium","Einsteinium","Curium","Fermium"]]
}
});

/* =========================================================================
   STORAGE ADAPTER FOR DEVELOPER QUESTION & SETTINGS STUDIO
   ========================================================================= */

const STORAGE_CUSTOM_BANK_KEY = "qc2027_custom_bank_v1";
const STORAGE_SETTINGS_KEY = "qc2027_settings_v1";

function safeStorageGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) {
    return false;
  }
}

function getAppSettings() {
  const saved = safeStorageGet(STORAGE_SETTINGS_KEY, {});
  return {
    easyReward: typeof saved.easyReward === "string" && saved.easyReward.trim() ? saved.easyReward.trim() : DEFAULT_APP_SETTINGS.easyReward,
    normalReward: typeof saved.normalReward === "string" && saved.normalReward.trim() ? saved.normalReward.trim() : DEFAULT_APP_SETTINGS.normalReward,
    hardReward: typeof saved.hardReward === "string" && saved.hardReward.trim() ? saved.hardReward.trim() : DEFAULT_APP_SETTINGS.hardReward,
    questionsPerRound: Math.max(1, Math.min(20, Number(saved.questionsPerRound) || DEFAULT_APP_SETTINGS.questionsPerRound)),
    timerSeconds: Math.max(5, Math.min(60, Number(saved.timerSeconds) || DEFAULT_APP_SETTINGS.timerSeconds)),
    devNames: typeof saved.devNames === "string" && saved.devNames.trim() ? saved.devNames.trim() : DEFAULT_APP_SETTINGS.devNames,
    strictAllCorrect: typeof saved.strictAllCorrect === "boolean" ? saved.strictAllCorrect : DEFAULT_APP_SETTINGS.strictAllCorrect
  };
}

function saveAppSettings(nextSettings) {
  const merged = { ...DEFAULT_APP_SETTINGS, ...nextSettings };
  safeStorageSet(STORAGE_SETTINGS_KEY, merged);
  return getAppSettings();
}

function resetAppSettings() {
  try {
    localStorage.removeItem(STORAGE_SETTINGS_KEY);
  } catch (_) {}
  return { ...DEFAULT_APP_SETTINGS };
}

function getBaseSlotQuestions(cls, subjectId, level) {
  cls = Number(cls) || 1;
  const rows = (QUIZ_BANK[cls] && QUIZ_BANK[cls][subjectId] && QUIZ_BANK[cls][subjectId][level]) || [];
  const items = rows.map(row => ({
    q: row[0],
    opts: [row[1], row[2], row[3], row[4]],
    ans: 0,
    source: "default"
  }));

  if (cls === 6 && level === "easy" && typeof CLASS_6_EASY_ALL !== "undefined" && CLASS_6_EASY_ALL[subjectId]) {
    CLASS_6_EASY_ALL[subjectId].forEach(item => {
      items.push({
        q: item.q,
        opts: [...item.opts],
        ans: item.ans,
        source: "default"
      });
    });
  }
  return items;
}

function getCustomOverrides() {
  return safeStorageGet(STORAGE_CUSTOM_BANK_KEY, {});
}

function getSlotKey(cls, subjectId, level) {
  return `${Number(cls)}|${subjectId}|${level}`;
}

function getSlotQuestionsEditable(cls, subjectId, level) {
  const overrides = getCustomOverrides();
  const key = getSlotKey(cls, subjectId, level);
  if (overrides && Array.isArray(overrides[key])) {
    return overrides[key].map(item => ({
      q: String(item.q || ""),
      opts: Array.isArray(item.opts) ? item.opts.slice(0, 4).map(String) : ["", "", "", ""],
      ans: Math.max(0, Math.min(3, Number(item.ans) || 0)),
      source: "custom"
    }));
  }
  return getBaseSlotQuestions(cls, subjectId, level);
}

function saveSlotQuestionsEditable(cls, subjectId, level, list) {
  const overrides = getCustomOverrides();
  const key = getSlotKey(cls, subjectId, level);
  overrides[key] = list.map(item => ({
    q: String(item.q || "").trim(),
    opts: [0, 1, 2, 3].map(i => String((item.opts && item.opts[i]) || "").trim()),
    ans: Math.max(0, Math.min(3, Number(item.ans) || 0))
  }));
  safeStorageSet(STORAGE_CUSTOM_BANK_KEY, overrides);
}

function resetSlotToDefault(cls, subjectId, level) {
  const overrides = getCustomOverrides();
  const key = getSlotKey(cls, subjectId, level);
  if (overrides && key in overrides) {
    delete overrides[key];
    safeStorageSet(STORAGE_CUSTOM_BANK_KEY, overrides);
  }
}

function resetAllCustomQuestions() {
  try {
    localStorage.removeItem(STORAGE_CUSTOM_BANK_KEY);
  } catch (_) {}
}

/* =========================================================================
   LOOKUP ENGINE — called by game.js as getQuestionsFor(subject, level, cls)
   ========================================================================= */
const _usedQuestions = {};

function _shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function _toShuffledGameQuestion(item) {
  const safeOpts = [0, 1, 2, 3].map(i => (item.opts && item.opts[i]) || `Option ${i + 1}`);
  const correctText = safeOpts[Math.max(0, Math.min(3, Number(item.ans) || 0))];
  const opts = _shuffle(safeOpts);
  return { q: item.q, opts, ans: opts.indexOf(correctText) };
}

function getQuestionsFor(subjectId, level, cls, countOverride) {
  cls = Number(cls) || 1;
  const settings = getAppSettings();
  const roundCount = Math.max(1, Math.min(20, Number(countOverride) || settings.questionsPerRound || 5));
  const pool = getSlotQuestionsEditable(cls, subjectId, level);
  if (pool.length === 0) return [];

  const takeCount = Math.min(roundCount, pool.length);
  const poolKey = `${cls}|${subjectId}|${level}`;
  const used = _usedQuestions[poolKey] || (_usedQuestions[poolKey] = new Set());

  let fresh = pool.filter(p => !used.has(p.q));
  if (fresh.length < takeCount) {
    const need = takeCount - fresh.length;
    const keep = new Set(fresh.map(p => p.q));
    used.clear();
    keep.forEach(k => used.add(k));
    const others = _shuffle(pool.filter(p => !keep.has(p.q))).slice(0, need);
    fresh = fresh.concat(others);
  }
  const picked = _shuffle(fresh).slice(0, takeCount);
  picked.forEach(p => used.add(p.q));
  return picked.map(p => _toShuffledGameQuestion(p));
}
