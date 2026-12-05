/* =====================================================================
   DHEEMANT — THE DEVELOPER QUEST · CONTENT FILE
   ---------------------------------------------------------------------
   Every word on the site comes from this file. Edit here, not in the UI.
   Content below is taken from the resume (Nov 2026).
   Empty strings / empty arrays are hidden automatically.
   ===================================================================== */

window.PORTFOLIO = {
  player: {
    name: "Dheemant Kalia",
    handle: "DHEEMANT",
    title: "Computer Engineering Student",
    class: "Software Engineer in Training",
    level: 20,                       // not your age — your developer journey
    levelTitle: "COMPUTER ENGINEER",
    xp: 8200,
    xpNext: 10000,
    tagline: "Building privacy-first AI, learning tools, and things people can actually use.",
    intro: ["Computer Engineering student at Thapar.", "Developer.", "Builder."],
    bio: "I like turning ideas into things people can actually use — lately that means on-device AI that keeps your data on your machine.",
    currentlyLearning: ["C++", "DSA", "AI / ML", "Backend"],
    currentQuest: ["Master the fundamentals.", "Build better systems.", "Ship more projects."],
    mainQuest: "Ship software people rely on.",
    lookingFor: "Looking for internships, collaborations and interesting problems.",
  },

  education: [
    { school: "Thapar Institute of Engineering and Technology, Patiala", degree: "B.Tech in Computer Engineering", period: "Aug 2024 – June 2028", score: "CGPA 8.30" },
    { school: "Cambridge International School, Jalandhar", degree: "Senior Secondary Education", period: "2009 – 2024", score: "Grade 12: 90.8%" },
  ],

  // headline numbers on the player card (all from the resume)
  stats: [
    { k: "CGPA", v: "8.30" },
    { k: "Hackathon podiums", v: "4" },
    { k: "Projects shipped", v: "2" },
    { k: "LeetCode solved", v: "125", live: "lc-solved" }, // live-updated from LeetCode
  ],

  links: {
    github: "https://github.com/dheemant-k",
    githubLabel: "github.com/dheemant-k",
    linkedin: "https://www.linkedin.com/in/dheemant-kalia-a96841201",
    email: "dheemant2006@gmail.com",
    resume: "assets/resume.pdf",
  },

  /* ---------------- AI LAB · projects ---------------- */
  projects: [
    {
      id: "astra",
      name: "Astra",
      tagline: "Privacy-First Browser Automation Agent",
      category: "On-device AI",
      status: "completed",
      difficulty: 5, // 1 small experiment … 5 major project (complexity, not skill)
      problem:
        "Browser agents that automate web tasks usually ship screenshots full of personal data — ID numbers, phone numbers, API keys, faces — straight to the cloud.",
      solution:
        "A Chrome MV3 agent that automates web tasks while redacting PII on-device, before any data leaves the machine.",
      architecture: [
        "Two-tier planner: a local Llama-3.2-1B on WebGPU (WebLLM) acts first with zero network calls",
        "Escalates only redacted screenshots to a cloud vision model, with an offline rule-based fallback",
        "In-browser vision pipeline: Tesseract.js OCR, UltraFace ONNX face detection, INT8-quantized DeiT-Tiny ID-document classifier",
        "Label-based field redaction and consent gating for irreversible actions",
      ],
      tech: ["JavaScript", "Python", "FastAPI", "ONNX Runtime Web", "WebLLM", "Tesseract.js", "Playwright"],
      role: "",
      challenges:
        "Fitting a vision model in the browser: the ID-document classifier was quantized from 22 MB to 5.5 MB at only 0.5% accuracy loss (84% accuracy).",
      result: "Won the Smart India Hackathon 2026 internal round. Verified by 375 automated tests and an end-to-end Playwright harness.",
      achievement: "SIH 2026 — Internal Round Winner",
      links: { github: "", demo: "" }, // TODO: add repo / demo links
      screenshots: [],
    },
    {
      id: "neurolearn",
      name: "NeuroLearn",
      tagline: "Real-time Adaptive Learning & ADHD Pre-Screening Platform",
      category: "AI",
      status: "completed",
      difficulty: 4,
      problem:
        "Learners with ADHD get the same one-size-fits-all content as everyone else, and nothing notices when their attention drifts.",
      solution:
        "A real-time adaptive learning platform that supports ADHD learners through personalized content delivery and behavioral analysis.",
      architecture: [
        "LSTM model that captures temporal learning patterns and adjusts content based on engagement and responses",
        "OpenCV eye-tracking module that monitors attention span and detects focus shifts in real time",
        "React front end for the interactive learning experience",
      ],
      tech: ["Python", "React.js", "TensorFlow", "OpenCV", "LSTM"],
      role: "",
      challenges: "",
      result: "3rd place at Makeathon 8.0 with an end-to-end system combining machine learning, computer vision and interactive frontend design.",
      achievement: "Makeathon 8.0 — 3rd Place",
      links: { github: "", demo: "" }, // TODO
      screenshots: [],
    },
  ],

  /* ---------------- ACTIVITY · live heatmaps ---------------- */
  // Public usernames — the site fetches these calendars live (cached 6h).
  coding: { github: "dheemant-k", leetcode: "dheemantk" },

  coreCS: ["Object-Oriented Programming", "Operating Systems", "Computer Networks", "Database Management Systems"],

  // Skill tree. status: unlocked | learning | locked. `req` shows on locked nodes.
  skillTree: [
    {
      name: "AI / ML",
      children: [
        { name: "TensorFlow", status: "unlocked", children: [{ name: "LSTM", status: "unlocked" }] },
        { name: "Computer Vision", status: "unlocked", children: [{ name: "OpenCV", status: "unlocked" }, { name: "Tesseract.js", status: "unlocked" }] },
        { name: "On-device AI", status: "unlocked", children: [{ name: "ONNX Runtime Web", status: "unlocked" }, { name: "WebLLM", status: "unlocked" }, { name: "Quantization", status: "unlocked" }] },
      ],
    },
    {
      name: "SOFTWARE ENGINEERING",
      children: [
        { name: "Backend", status: "unlocked", children: [{ name: "Node.js / Express", status: "unlocked" }, { name: "FastAPI", status: "unlocked" }, { name: "REST APIs", status: "unlocked" }] },
        { name: "Frontend", status: "unlocked", children: [{ name: "React.js", status: "unlocked" }] },
        { name: "Databases", status: "unlocked", children: [{ name: "SQL / SQLite", status: "unlocked" }, { name: "MongoDB", status: "unlocked" }, { name: "Firebase", status: "unlocked" }] },
        { name: "Testing", status: "unlocked", children: [{ name: "Playwright", status: "unlocked" }] },
        { name: "System Design", status: "locked", req: "Next on the list" },
      ],
    },
  ],

  /* ---------------- INVENTORY · tech (also what the ? crates drop) ---------------- */
  inventory: [
    { id: "python", name: "Python", icon: "🐍", type: "Spellbook", usedFor: "ML, backends, scripting", equipped: true },
    { id: "cpp", name: "C++", icon: "⚔", type: "Weapon", usedFor: "Problem solving and LeetCode", equipped: true },
    { id: "js", name: "JavaScript", icon: "📜", type: "Scroll", usedFor: "Browser agents, web apps", equipped: true },
    { id: "react", name: "React.js", icon: "⚛", type: "Armor", usedFor: "Frontend interfaces", equipped: true },
    { id: "node", name: "Node / Express", icon: "🟩", type: "Shield", usedFor: "Backend services", equipped: true },
    { id: "fastapi", name: "FastAPI", icon: "⚡", type: "Boots of Speed", usedFor: "Model-serving APIs", equipped: true },
    { id: "tf", name: "TensorFlow", icon: "🧠", type: "Arcane Staff", usedFor: "Deep learning (LSTMs)", equipped: true },
    { id: "opencv", name: "OpenCV", icon: "👁", type: "Lens of Truth", usedFor: "Computer vision, eye tracking", equipped: true },
    { id: "onnx", name: "ONNX / WebLLM", icon: "💾", type: "Pocket Dimension", usedFor: "Running models on-device in the browser", equipped: true },
    { id: "db", name: "SQL / MongoDB", icon: "🗄", type: "Map", usedFor: "Storing and querying data", equipped: true },
    { id: "git", name: "Git", icon: "🌐", type: "Time Scroll", usedFor: "Version control — undoing mistakes", equipped: true },
    { id: "playwright", name: "Playwright", icon: "🎭", type: "Familiar", usedFor: "End-to-end testing", equipped: true },
  ],

  /* ---------------- ARENA · achievements ---------------- */
  achievements: [
    { icon: "🥇", title: "SMART INDIA HACKATHON 2026", desc: "Winner, internal round — built Astra" },
    { icon: "🥉", title: "MAKEATHON 8.0", desc: "3rd place — built NeuroLearn" },
    { icon: "🏅", title: "CUP-JI SPONSORED TRACK", desc: "Winner — recognized for innovation and practical applicability" },
    { icon: "🥈", title: "SUSTAINATHON (ENACTUS TIET)", desc: "2nd place — sustainability strategy for a cold-chain logistics company" },
    { icon: "🎤", title: "GUILD LEADER", desc: "Manager, Technical Affairs — Thapar Toastmasters" },
  ],
  // Popup the first time someone walks into the Arena
  arenaUnlock: { title: "HACKATHON WINNER", quote: "Built something worth showing.", reward: "🥇 SIH 2026 INTERNAL ROUND" },

  /* ---------------- GUILD HALL · experience ---------------- */
  experience: [
    {
      org: "Thapar Toastmasters Club",
      role: "Manager — Technical Affairs",
      period: "2025 – 2026",
      quests: [
        "Ran the club's technical operations",
        "Selected among the top public speakers on campus",
        "Led marketing for Toast Talks 10.0, the club's flagship public speaking carnival",
      ],
    },
  ],

  /* ---------------- QUEST LOG ---------------- */
  mainQuest: {
    title: "SHIP SOFTWARE PEOPLE RELY ON",
    objectives: [
      { text: "Learn the fundamentals", done: true },
      { text: "Build real projects", done: true },
      { text: "Win a hackathon", done: true },
      { text: "Master DSA", done: false },
      { text: "Build production systems", done: false },
      { text: "Ship more", done: false },
    ],
  },
  // kind: done | current | side
  quests: [
    { kind: "done", text: "Build NeuroLearn" },
    { kind: "done", text: "Place 3rd at Makeathon 8.0" },
    { kind: "done", text: "Build Astra, a privacy-first browser agent" },
    { kind: "done", text: "Win the SIH 2026 internal round" },
    { kind: "current", text: "Master DSA" },
    { kind: "side", text: "Build something weird" },
  ],

  /* ---------------- LIBRARY ---------------- */
  // why / reflection / rating are yours to write — empty fields stay hidden
  books: [
    { id: "1984", title: "1984", author: "George Orwell", color: "#b23a3a", keyIdea: "Whoever controls language and records controls what people can think.", why: "", rating: null, reflection: "" },
    { id: "animal-farm", title: "Animal Farm", author: "George Orwell", color: "#3a7d44", keyIdea: "Revolutions can slowly become the thing they replaced.", why: "", rating: null, reflection: "" },
    { id: "dorian-gray", title: "The Picture of Dorian Gray", author: "Oscar Wilde", color: "#5b4b8a", keyIdea: "A life lived only for appearances has a hidden cost.", why: "", rating: null, reflection: "" },
  ],
  curiosities: [], // e.g. "Compilers", "How databases index"

  /* ---------------- BARD'S TAVERN · hobbies ---------------- */
  hobbies: [
    { icon: "🎸", name: "Guitar", text: "Learning by ear and by grinding chord shapes.", quest: "Learn barre chords" },
    { icon: "🎤", name: "Public Speaking", text: "Toastmasters — selected among the top public speakers on campus.", quest: "" },
    { icon: "🎬", name: "Video Editing", text: "Cutting things together until the pacing feels right.", quest: "" },
    { icon: "🍿", name: "Movies", text: "Good stories, any genre.", quest: "" },
  ],

  /* ---------------- MISC ---------------- */
  tips: [
    "Consistency beats motivation.",
    "Every expert was once a beginner.",
    "Build things you can show.",
    "Read the error message.",
    "Ship it.",
    "One more problem.",
    "Stomp bugs from above. Never touch them from the side.",
  ],
};
