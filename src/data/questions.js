const questions = [
  {
    id: 1,
    category: "Web Development",
    difficulty: "Easy",
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Machine Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language",
    explanation: "HTML stands for Hyper Text Markup Language. It provides the structure of web pages."
  },
  {
    id: 2,
    category: "JavaScript",
    difficulty: "Easy",
    question: "Which keyword declares a variable that can be reassigned in JavaScript?",
    options: ["const", "let", "static", "define"],
    answer: "let",
    explanation: "The let keyword declares a block-scoped variable that can be reassigned."
  },
  {
    id: 3,
    category: "React",
    difficulty: "Medium",
    question: "What is React primarily used for?",
    options: [
      "Building user interfaces",
      "Managing computer hardware",
      "Creating database servers",
      "Designing operating systems"
    ],
    answer: "Building user interfaces",
    explanation: "React is a JavaScript library used to build interactive user interfaces."
  },
  {
    id: 4,
    category: "CSS",
    difficulty: "Easy",
    question: "Which CSS property changes the text color?",
    options: ["background", "font-style", "color", "text-align"],
    answer: "color",
    explanation: "The color property sets the foreground color of text."
  },
  {
    id: 5,
    category: "Programming",
    difficulty: "Medium",
    question: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Advanced Program Integration",
      "Automated Processing Internet",
      "Application Process Instruction"
    ],
    answer: "Application Programming Interface",
    explanation: "An API defines how different software applications communicate."
  },
  {
    id: 6,
    category: "Databases",
    difficulty: "Medium",
    question: "Which language is commonly used to query relational databases?",
    options: ["HTML", "SQL", "CSS", "XML"],
    answer: "SQL",
    explanation: "SQL stands for Structured Query Language and is used to manage relational databases."
  },
  {
    id: 7,
    category: "Git",
    difficulty: "Medium",
    question: "Which Git command saves a snapshot of staged changes?",
    options: ["git push", "git pull", "git commit", "git clone"],
    answer: "git commit",
    explanation: "git commit records staged changes in the local repository."
  },
  {
    id: 8,
    category: "Networking",
    difficulty: "Hard",
    question: "What does DNS primarily do?",
    options: [
      "Encrypts website passwords",
      "Translates domain names into IP addresses",
      "Stores website images",
      "Speeds up computer processors"
    ],
    answer: "Translates domain names into IP addresses",
    explanation: "DNS helps devices find servers by translating domain names into IP addresses."
  },
  {
    id: 9,
    category: "JavaScript",
    difficulty: "Hard",
    question: "Which array method creates a new array by transforming each element?",
    options: ["filter()", "map()", "find()", "push()"],
    answer: "map()",
    explanation: "map() runs a callback on each array element and returns a new array."
  },
  {
    id: 10,
    category: "Web Development",
    difficulty: "Hard",
    question: "What is the main purpose of HTTPS?",
    options: [
      "To make websites load without images",
      "To secure communication between a browser and a server",
      "To replace JavaScript",
      "To store website files locally"
    ],
    answer: "To secure communication between a browser and a server",
    explanation: "HTTPS uses encryption through TLS to protect data exchanged between browsers and servers."
  }
];

export default questions;
