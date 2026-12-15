export const profile = {
  name: "Zulqarnain Saeed",
  role: "Computer Science Undergraduate",
  location: "Lahore, Pakistan",
  email: "zulqarnainsaeed2005@gmail.com",
  phone: "+92 347 4897898",
  phoneHref: "tel:+923474897898",
  github: "https://github.com/zulqarnain-saeed",
  linkedin: "https://www.linkedin.com/in/zulqarnain-saeed/",
  leetcode: "https://leetcode.com/u/zulqarnain-saeed/",
  hackerrank: "https://www.hackerrank.com/profile/zulqarnain_saeed",
  resume: "/resume.html",
  portrait: "/me.jpg",
  availability: "Available for software engineering internships",
  summary:
    "Computer Science undergraduate at the University of Central Punjab. I develop C++ applications, explore operating-system concepts and algorithms, and build responsive web experiences. I'm strengthening my software engineering foundations while exploring AI, cybersecurity, DevOps and cloud engineering.",
};

export type SkillKey = "cpp" | "web" | "tools";

export type Project = {
  id: string;
  title: string;
  eyebrow: string;
  year: string;
  summary: string;
  detail: string;
  stack: string[];
  skills: SkillKey[];
  image?: string;
  art?: "nexus" | "os" | "zaq" | "zsat" | "zakat";
  github: string;
  live?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "nexus",
    title: "Nexus Grid",
    eyebrow: "C++ / Data Structures / Algorithms",
    year: "2026",
    summary: "An emergency-response simulator combining route planning, priority dispatch, citizen lookup and inventory operations.",
    detail:
      "A fourth-semester data structures project that uses graphs and Dijkstra's algorithm for routing; heaps and queues for dispatch; AVL/BST trees, hashing and file I/O for records; and Huffman coding for log compression. It demonstrates how foundational data structures support a modular simulation.",
    stack: ["C++", "Dijkstra", "BFS / DFS", "Heaps", "AVL / BST", "Hashing", "File I/O"],
    skills: ["cpp", "tools"],
    art: "nexus",
    github: "https://github.com/zulqarnain-saeed/Nexus-Grid-Recommendation-System",
    featured: true,
  },
  {
    id: "os",
    title: "Interactive Operating System Simulator",
    eyebrow: "C++ / OOP / Systems",
    year: "2026",
    summary: "An interactive operating-system model covering processes, FCFS and priority scheduling, memory, devices and files.",
    detail:
      "An object-oriented C++ application modelling how operating-system components interact. Includes process management, FCFS and priority scheduling, simulated memory allocation, device operations, a file system and a system clock. Built across multiple source and header files using encapsulation, inheritance and polymorphism.",
    stack: ["C++", "OOP", "STL", "FCFS", "Priority scheduling", "Systems"],
    skills: ["cpp"],
    art: "os",
    github: "https://github.com/zulqarnain-saeed/Interactive-OS-Simulator",
    featured: true,
  },
  {
    id: "zaq",
    title: "ZAQ Bank Management System",
    eyebrow: "C++ / File Handling",
    year: "2025",
    summary: "Educational banking workflow simulator with customer and employee interfaces, transfers and transaction history.",
    detail:
      "Second-semester C++ coursework. Implements customer and employee menus, account operations, input checks, fund transfers and local text-file persistence using functions and C-style character arrays. This is a learning project, not a secure financial service.",
    stack: ["C++", "File Handling", "Functions", "Validation"],
    skills: ["cpp"],
    art: "zaq",
    github: "https://github.com/zulqarnain-saeed/Zaq_Bank_Management_System",
    featured: true,
  },
  {
    id: "zentorix",
    title: "Zentorix Website",
    eyebrow: "Web / Business Experience",
    year: "2026",
    summary: "A responsive business website with service presentations, a portfolio, pricing, policies and contact details.",
    detail:
      "A multi-section static website developed using HTML, CSS and JavaScript, with responsive layouts, visual details and a publicly hosted preview. The repository contains the frontend, not a separate backend service.",
    stack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    skills: ["web"],
    image: "/projects/zentorix.jpg",
    github: "https://github.com/zulqarnain-saeed/zentorix",
    live: "https://zentorix.netlify.app/",
  },
  {
    id: "video",
    title: "Video Splicer",
    eyebrow: "JavaScript / Browser Tool",
    year: "2026",
    summary: "A client-side video cutting interface using browser media APIs to record and export edited sections.",
    detail:
      "A single-page media experiment designed to work with local video files. It uses native browser video, captureStream and MediaRecorder capabilities. Export compatibility depends on the browser and supported codecs.",
    stack: ["JavaScript", "HTML5 Video", "MediaRecorder", "CSS3"],
    skills: ["web", "tools"],
    image: "/projects/video.jpg",
    github: "https://github.com/zulqarnain-saeed/video_splicer",
    live: "https://zulqarnain-saeed.github.io/video_splicer/",
  },
  {
    id: "zsat",
    title: "Z-SAT Bank",
    eyebrow: "C++ / Programming Fundamentals",
    year: "2025",
    summary: "An introductory ATM and banking simulation built with arrays, menus, control flow and simple calculations.",
    detail:
      "A first-semester C++ project with account creation, balance operations, a currency converter, a loan-checking example and a menu-based help assistant. Data is stored in memory; example credentials are not production authentication.",
    stack: ["C++", "Arrays", "Loops", "Conditions"],
    skills: ["cpp"],
    art: "zsat",
    github: "https://github.com/zulqarnain-saeed/Z-SAT-Bank-System",
  },
  {
    id: "zakat",
    title: "Zakat Calculator",
    eyebrow: "C++ / Utility",
    year: "2025",
    summary: "Console-based calculation of net assets, a gold-based Nisab threshold and a 2.5% Zakat estimate.",
    detail:
      "Collects values for assets and liabilities, asks the user to enter a gold price per gram, and calculates a simplified gold-based Nisab comparison. It does not fetch real-time gold prices or provide individualized religious or financial advice.",
    stack: ["C++", "Functions", "Arithmetic", "Console I/O"],
    skills: ["cpp", "tools"],
    art: "zakat",
    github: "https://github.com/zulqarnain-saeed/Zakat_Calculator",
  },
  {
    id: "cafe",
    title: "Cafe & Co",
    eyebrow: "Web / Hospitality",
    year: "2026",
    summary: "Responsive café front-end with a menu, featured dishes, chef profiles, gallery and contact actions.",
    detail:
      "A single-page hospitality website concept created using HTML, CSS and JavaScript. Includes responsive design and calls to action. The repository does not contain a reservation database or payment backend.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    skills: ["web"],
    image: "/projects/cafe.jpg",
    github: "https://github.com/zulqarnain-saeed/Cafe-Co",
    live: "https://zulqarnain-saeed.github.io/Cafe-Co/",
  },
  {
    id: "dera",
    title: "Dera Ali Akbar",
    eyebrow: "Web / Restaurant",
    year: "2026",
    summary: "Restaurant website concept featuring a premium interface, menu highlights, gallery and reservation prompts.",
    detail:
      "A static responsive website that presents a Pakistani restaurant's brand and dining experience. It features a premium dark visual style, menu sections and contact calls to action, without a dedicated reservation backend.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    skills: ["web"],
    image: "/projects/dera.jpg",
    github: "https://github.com/zulqarnain-saeed/Dera-Ali-Akbar",
    live: "https://zulqarnain-saeed.github.io/Dera-Ali-Akbar/",
  },
  {
    id: "sensations",
    title: "Sensations Bake & Coffee House",
    eyebrow: "Web / Bakery",
    year: "2026",
    summary: "Responsive bakery website with product highlights, story, reviews and visitor information.",
    detail:
      "Frontend design for a bakery and coffee house in Rahim Yar Khan. Built with HTML, CSS and JavaScript to present the business and support visitors in exploring the menu and finding contact information.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    skills: ["web"],
    image: "/projects/sensations.jpg",
    github: "https://github.com/zulqarnain-saeed/Sensations-Bake-Coffee-House",
    live: "https://zulqarnain-saeed.github.io/Sensations-Bake-Coffee-House/",
  },
  {
    id: "azmat",
    title: "Azmat Homestay",
    eyebrow: "Web / Accommodation",
    year: "2026",
    summary: "Accommodation website highlighting rooms, amenities, reviews and WhatsApp-oriented contact.",
    detail:
      "A hostel showcase with a responsive layout, scroll animations and a front-end inquiry interaction. The current form is not connected to a server; inquiries rely on an external WhatsApp link.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    skills: ["web"],
    image: "/projects/azmat.jpg",
    github: "https://github.com/zulqarnain-saeed/Azmat-Homestay-Boys-hostel-",
    live: "https://zulqarnain-saeed.github.io/Azmat-Homestay-Boys-hostel-/",
  },
  {
    id: "flower",
    title: "Rose Bloom Animation",
    eyebrow: "Web / Creative Coding",
    year: "2026",
    summary: "Interactive rose animation created with JavaScript-generated petals and layered CSS motion.",
    detail:
      "A creative front-end experiment featuring timed stem growth, blooming petals, falling-petal effects and optional background audio, subject to browser audio permissions.",
    stack: ["JavaScript", "CSS Animation", "HTML5"],
    skills: ["web", "tools"],
    image: "/projects/flower.jpg",
    github: "https://github.com/zulqarnain-saeed/flower-animation-",
    live: "https://zulqarnain-saeed.github.io/flower-animation-/",
  },
  {
    id: "coursework",
    title: "UCP Coursework",
    eyebrow: "Learning / Programming",
    year: "2026",
    summary: "A collection of university programming labs, exercises and notebooks.",
    detail:
      "A coursework archive containing C++ practice programs, including a classical Caesar-shift exercise, as well as supplementary files and notebooks. The collection is not a single deployable application.",
    stack: ["C++", "Coursework", "Notebook"],
    skills: ["cpp", "tools"],
    github: "https://github.com/zulqarnain-saeed/UCP-Works",
  },
  {
    id: "first-cpp",
    title: "First C++ Project",
    eyebrow: "Learning / C++",
    year: "2025",
    summary: "A first console program created in Visual Studio to practice C++ input/output and project structure.",
    detail:
      "An introductory C++ exercise demonstrating the main function, iostream output and Visual Studio solution files. Included to show early progress, not as a large software application.",
    stack: ["C++", "Visual Studio", "Console"],
    skills: ["cpp"],
    github: "https://github.com/zulqarnain-saeed/myfirstprojectcpp",
  },
  {
    id: "portfolio-site",
    title: "Personal Portfolio",
    eyebrow: "React / TypeScript / Frontend",
    year: "2026",
    summary: "The personal website you are viewing, built with React, TypeScript, Vite and a responsive component system.",
    detail:
      "A portfolio showcasing projects, education, professional experience, certifications and technical interests. Built with reusable React components and a structured data model, hosted on Netlify.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Netlify"],
    skills: ["web"],
    image: "/projects/portfolio.jpg",
    github: "https://github.com/zulqarnain-saeed/Zulqarnain-Saeed",
    live: "https://zulqarnain-saeed.netlify.app/",
  },
];

export const filters: { id: "all" | SkillKey; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "cpp", label: "C++ & systems" },
  { id: "web", label: "Web & UI" },
  { id: "tools", label: "Tools & learning" },
];

export const focus = [
  {
    num: "01",
    title: "Software development",
    body: "Building modular applications and using practical projects to improve code structure, debugging and problem solving.",
    tags: ["C++", "OOP", "File I/O"],
  },
  {
    num: "02",
    title: "Algorithms in practice",
    body: "Exploring graphs, shortest-path routing, hashing, priority queues and balanced trees through real program flows.",
    tags: ["DSA", "Dijkstra", "Graphs"],
  },
  {
    num: "03",
    title: "Systems fundamentals",
    body: "Understanding scheduling, memory, device management and the connection between software design and operating systems.",
    tags: ["Operating systems", "C++", "Linux"],
  },
  {
    num: "04",
    title: "Web experiences",
    body: "Creating responsive websites with clear navigation, readable layouts and practical user interfaces.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    num: "05",
    title: "Cybersecurity and AI",
    body: "Learning defensive security fundamentals and exploring ideas around safer AI agents and security-aware analysis.",
    tags: ["Security fundamentals", "AI safety"],
  },
  {
    num: "06",
    title: "Where I'm heading",
    body: "Developing toward software engineering while learning more about DevOps, DevSecOps, cloud platforms and automation.",
    tags: ["DevOps", "Cloud", "Automation"],
  },
];

export const skillGroups = [
  {
    title: "Programming languages",
    items: ["C++", "C", "Python", "JavaScript", "SQL / MySQL"],
  },
  {
    title: "Web development",
    items: ["HTML5", "CSS3", "Responsive design", "React", "TypeScript", "Vite"],
  },
  {
    title: "Computer science",
    items: ["Data Structures", "Algorithms", "OOP", "Graph Algorithms", "Operating Systems", "DBMS", "File I/O"],
  },
  {
    title: "Tools and environment",
    items: ["Git", "GitHub", "Visual Studio", "VS Code", "Ubuntu / Linux fundamentals", "Windows", "Debugging", "Networking fundamentals"],
  },
];

export const stackBars = [
  { label: "C++ and programming practice", value: 7, note: "7 project and coursework repos" },
  { label: "Web and browser work", value: 8, note: "8 web-facing repos" },
];

export const experience = [
  {
    org: "Success Factor",
    role: "Student Ambassador",
    when: "Nov 2026 – Present",
    place: "Lahore, Pakistan",
    points: [
      "Promote educational opportunities through campus and social media outreach.",
      "Connect students with relevant programs and support student engagement activities.",
      "Referred 50+ students through outreach initiatives.",
    ],
  },
  {
    org: "Mindbridge Pvt Ltd",
    role: "Customer Support Representative",
    when: "May 2024 – Jul 2024",
    place: "Lahore, Pakistan",
    points: [
      "Handled approximately 80–90 customer calls daily, documenting interactions in CRM systems.",
      "Achieved a reported 92% first-contact resolution through troubleshooting and communication.",
    ],
  },
];

export const education = {
  institution: "University of Central Punjab (UCP)",
  degree: "Bachelor of Science in Computer Science",
  period: "Sep 2024 – 2028 (expected)",
  location: "Lahore, Pakistan",
  cgpa: "3.53 / 4.00",
  highlights: ["Data Structures & Algorithms", "Object-Oriented Programming", "Operating Systems", "Database Management Systems", "Programming Fundamentals", "Computer Networking"],
};

export const certificates = [
  {
    id: "linux",
    issuer: "Cisco Networking Academy / NDG",
    track: "Linux",
    title: "Linux Essentials",
    when: "2026",
    credential: "NetAcad certificate",
    href: "https://www.netacad.com/certificates?issuanceId=aed3a0e6-05a5-41af-8af3-8b89029e7b0a",
    featured: true,
  },
  {
    id: "google-net",
    issuer: "Google",
    track: "Networking",
    title: "The Bits and Bytes of Computer Networking",
    when: "2025",
    credential: "Coursera",
    href: "https://www.coursera.org/verify/FJ3U0NZWMS2L",
    featured: true,
  },
  {
    id: "google-it",
    issuer: "Google",
    track: "IT support",
    title: "Technical Support Fundamentals",
    when: "2025",
    credential: "Coursera",
    href: "https://www.coursera.org/verify/W7M1YBNF3M9P",
    featured: true,
  },
  {
    id: "google-sec",
    issuer: "Google",
    track: "Cybersecurity",
    title: "Play It Safe: Manage Security Risks",
    when: "2025",
    credential: "Coursera",
    href: "https://www.coursera.org/verify/4DS4USRGQGA3",
  },
  {
    id: "py-start",
    issuer: "University of Michigan",
    track: "Python",
    title: "Programming for Everybody (Getting Started with Python)",
    when: "2024",
    credential: "Coursera",
    href: "https://www.coursera.org/verify/XAFVE4RXEW1H",
  },
  {
    id: "py-ds",
    issuer: "University of Michigan",
    track: "Python",
    title: "Python Data Structures",
    when: "2025",
    credential: "Coursera",
    href: "https://www.coursera.org/verify/GTIOBR22FZV6",
  },
  {
    id: "cpp",
    issuer: "Simplilearn",
    track: "Programming",
    title: "Programming with C++",
    when: "2025",
    credential: "Listed in portfolio records",
    href: "https://www.linkedin.com/in/zulqarnain-saeed/",
  },
  {
    id: "comms",
    issuer: "LearnKartS / HEC",
    track: "Professional skills",
    title: "Effective Communication Skills",
    when: "2026",
    credential: "Listed in portfolio records",
    href: "https://www.linkedin.com/in/zulqarnain-saeed/",
  },
  {
    id: "ms-debug",
    issuer: "Microsoft Learn Student Ambassadors",
    track: "Career development",
    title: "Debugging The Interview",
    when: "2025",
    credential: "LinkedIn record",
    href: "https://www.linkedin.com/in/zulqarnain-saeed/",
  },
];

export const achievements = [
  {
    title: "HPE CodeWars 2025",
    detail: "17th place with 1,730 points in C++ competitive programming challenges.",
  },
  {
    title: "Academic progress",
    detail: "3.53 / 4.00 CGPA in BS Computer Science, University of Central Punjab.",
  },
  {
    title: "Project portfolio",
    detail: "15 public repositories documenting C++ systems, coursework, web interfaces and browser tools.",
  },
];
