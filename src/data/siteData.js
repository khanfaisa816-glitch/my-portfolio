export const site = {
  name: "Shah Faisal Khan",
  firstName: "Shah Faisal",
  lastName: "Khan",
  initials: "SFK",
  role: "Software Engineering Student / Full-Stack Developer / AI & Automation Enthusiast",
  location: "Peshawar, Pakistan",
  availability: "Open to opportunities & collaborations",
  email: "khanfaisa816@gmail.com",
  socials: {
    github: "https://github.com/khanfaisa816-glitch",
    linkedin: "https://www.linkedin.com/in/shah-faisal-khan-3586783a0",
  },
  formspreeId: "",
};

export const navLinks = [
  { index: "01", label: "Opening", href: "#home" },
  { index: "02", label: "Profile", href: "#profile" },
  { index: "03", label: "Capabilities", href: "#capabilities" },
  { index: "04", label: "Selected Work", href: "#work" },
  { index: "05", label: "Trajectory", href: "#trajectory" },
  { index: "06", label: "Contact", href: "#contact" },
];

export const profile = {
  statement: "Curious mind. Engineering mindset. Continuous growth.",
  lead: "I'm Shah Faisal Khan — a software engineering student who believes good software is equal parts logic, empathy, and craft.",
  paragraphs: [
    "My journey in software engineering started with curiosity about how things work and grew into a passion for building things that matter. From learning the fundamentals of C++ and data structures to crafting full-stack web applications, I've been steadily shaping my skills around one goal: turning ideas into useful digital products.",
    "I'm especially drawn to the intersection of modern web development and artificial intelligence. The idea that software can not only function but also think, assist, and automate is what drives me to keep learning and building.",
    "I approach every problem with an engineering mindset — break it down, understand it deeply, and build a solution that's clean and reliable. I value continuous growth, thoughtful design, and writing code I can be proud of.",
  ],
  facts: [
    { label: "Based in", value: "Peshawar, Pakistan" },
    { label: "Education", value: "Software Engineering, UET Peshawar" },
    { label: "Focus", value: "Full-Stack Development & AI" },
    { label: "Currently", value: "Exploring AI Automation & Agents" },
  ],
};

export const capabilities = [
  {
    index: "01",
    name: "Frontend",
    note: "Interfaces that feel clear, fast, and alive.",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    index: "02",
    name: "Backend",
    note: "The logic and systems behind the experience.",
    items: ["Node.js", "Express.js", "Supabase"],
  },
  {
    index: "03",
    name: "Programming",
    note: "Problem-solving and core fundamentals.",
    items: ["C++", "Python"],
  },
  {
    index: "04",
    name: "Tools",
    note: "The workflow I rely on to build and ship.",
    items: ["Git", "GitHub", "VS Code", "Vercel"],
  },
  {
    index: "05",
    name: "AI & Future Tech",
    note: "Areas I'm actively exploring and learning.",
    items: ["Generative AI", "Prompt Engineering", "AI Automation", "RAG & AI Agents (Learning)"],
  },
];

export const work = [
  {
    id: "findback",
    caseNo: "Case No. 01",
    name: "FindBack",
    thesis: "A lost-and-found platform built to reunite people with what matters.",
    description:
      "FindBack is a web application designed to help people report, discover, and recover lost belongings. The idea is simple but human: make the process of finding lost items clearer, faster, and more accessible through a thoughtful digital product.",
    problem: "Losing personal belongings is stressful, and the process of reporting or finding them is often scattered and unreliable.",
    built: "A focused web platform where people can report lost items, browse found reports, and connect through a clear, accessible interface.",
    outcome: "A practical product concept brought to life with full-stack development — combining a clean user experience with real application logic.",
    stack: ["React", "Node.js", "Express.js", "Supabase"],
    type: "Web Application",
    year: "2025",
    github: "https://github.com/khanfaisa816-glitch/find_back.git",
    live: "https://findback-three-gray.vercel.app/",
    image: "/images/findback-preview.svg",
  },
];

export const trajectory = [
  {
    index: "01",
    period: "Foundation",
    title: "Software Engineering at UET Peshawar",
    description:
      "Began my formal journey in software engineering, building a strong foundation in computing principles, problem-solving, and the mindset of an engineer.",
  },
  {
    index: "02",
    period: "Core Fundamentals",
    title: "C++ & Data Structures",
    description:
      "Developed programming fundamentals through C++ and Data Structures & Algorithms — learning to think logically, write efficient code, and solve problems systematically.",
  },
  {
    index: "03",
    period: "Building for the Web",
    title: "Frontend Development",
    description:
      "Moved into web development, learning to craft responsive, user-friendly interfaces with HTML, CSS, JavaScript, and React — where logic meets visual creativity.",
  },
  {
    index: "04",
    period: "End-to-End",
    title: "Full-Stack Development",
    description:
      "Expanded into backend development with Node.js, Express, and Supabase, learning to build complete applications from the interface to the database.",
  },
  {
    index: "05",
    period: "Exploring What's Next",
    title: "AI & Automation",
    description:
      "Currently exploring artificial intelligence, prompt engineering, and automation — driven by curiosity about how AI can make software more intelligent and useful.",
  },
];
