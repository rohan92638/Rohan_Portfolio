export function hasUrl(value) {
  return typeof value === "string" && /^https?:\/\/\S+/i.test(value.trim());
}

const email = "rohangupta.motihari@gmail.com";

export const profile = {
  name: "Rohan Kumar",
  role: "Python Full Stack Developer",
  email,
  emailHref: `https://mail.google.com/mail/?${new URLSearchParams({
    view: "cm",
    fs: "1",
    to: email,
    su: "Professional Opportunity – Python Full Stack Developer/ AIML",
    body: `Hello Rohan,

I'd like to discuss a professional opportunity with you.

Best regards,
[Your Name]
[Company Name]`,
  }).toString()}`,
  phone: "+91-9263893266",
  phoneHref: "tel:+919263893266",
  location: "Odisha, India",
  github: "https://github.com/rohan92638",
  linkedin: "https://www.linkedin.com/in/rohan-kumar-06b851237/",
  profileImage: "/profile.jpg",
  resume: "/resume.pdf",
  resumeName: "Rohan_Kumar_Resume.pdf",
};

export const navLinks = [
  { href: "#about", label: "About", code: "01_about" },
  { href: "#skills", label: "Skills", code: "02_skills" },
  { href: "#experience", label: "Experience", code: "03_experience" },
  { href: "#projects", label: "Projects", code: "04_projects" },
  { href: "#education", label: "Education", code: "05_education" },
  { href: "#contact", label: "Contact", code: "06_contact" },
];

export const hero = {
  eyebrow: "Epsum Labs Pvt. Ltd.",
  headline: "Hi, I'm Rohan Kumar",
  summary:
    "Python Full Stack Developer with 1 year of experience in Django, Django REST Framework, PostgreSQL, and React. I develop REST APIs and enterprise web applications, with hands-on work in computer vision, YOLOv8, and generative AI, including RAG.",
  badges: ["Python", "Django", "Django REST Framework", "React", "PostgreSQL", "YOLOv8", "RAG"],
};

export const terminal = {
  prompt: "rohan@portfolio:~",
  title: "SESSION // profile [rw]",
  stack: ["Python", "Django", "React", "PostgreSQL", "YOLOv8", "RAG"],
  lines: [
    { kind: "cmd", text: "$ whoami" },
    { kind: "out", text: "rohan_kumar" },
    { kind: "cmd", text: "$ role" },
    { kind: "out", text: "Python Full Stack Developer" },
    { kind: "cmd", text: "$ focus" },
    { kind: "out", text: "Django · React · computer vision · RAG" },
    { kind: "cmd", text: "$ tech_stack" },
    { kind: "chips" },
    { kind: "cmd", text: "$ status" },
    { kind: "out", text: "building useful software...", tone: "ai" },
  ],
};

export const about = {
  paragraphs: [
    "Hi, I'm Rohan Kumar, a Python Full Stack Developer specializing in Generative AI. I enjoy building scalable web applications, intelligent AI-powered solutions, and efficient backend systems that solve real-world problems.",
    "My technical expertise includes Python, Django, Django REST Framework, React, PostgreSQL, and REST API development. I also work with Generative AI technologies, including Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), embeddings, and vector databases to build intelligent applications.",
    "I have hands-on experience in Computer Vision using YOLOv8 and OpenCV, developing AI-based solutions for industrial applications such as object detection, smoke and fire detection, and safety monitoring. I am also familiar with database integration, API development, and building end-to-end applications.",
    "I am passionate about continuous learning, solving challenging technical problems, and transforming ideas into practical software solutions. My goal is to build reliable, scalable, and innovative applications while growing as a software engineer.",
  ],
};

export const daemons = [
  {
    id: "software_eng",
    name: "daemon.software_eng",
    tone: "green",
    text: "Scalable web applications and practical interfaces: React, Preact, HTML, CSS, and Bootstrap for responsive pages and ERP frontend updates.",
  },
  {
    id: "artificial_intelligence",
    name: "daemon.artificial_intelligence",
    tone: "cyan",
    text: "Large language models, retrieval-augmented generation, embeddings, vector databases, and semantic search.",
  },
  {
    id: "machine_learning",
    name: "daemon.machine_learning",
    tone: "amber",
    text: "Machine learning-based expense categorization and budget prediction, plus custom YOLOv8 model training for industrial object detection.",
  },
  {
    id: "computer_vision",
    name: "daemon.computer_vision",
    tone: "green",
    text: "YOLOv8, OpenCV, model training, and Label Studio annotation for Ladle Tracking, Wheel Mould Detection, and Smoke & Fire Detection.",
  },
  {
    id: "backend_dev",
    name: "daemon.backend_dev",
    tone: "green",
    wide: true,
    text: "Django and Django REST Framework for backend modules, REST APIs, and JWT authentication, with PostgreSQL and SQLite.",
  },
];

export const skillGroups = [
  {
    id: "programming",
    title: "PROGRAMMING",
    tone: "cyan",
    items: ["Python", "SQL", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "backend",
    title: "BACKEND",
    tone: "green",
    items: ["Django", "Django REST Framework", "Flask", "REST APIs", "JWT Authentication"],
  },
  {
    id: "frontend",
    title: "FRONTEND",
    tone: "cyan",
    items: ["React", "Preact", "Bootstrap"],
  },
  {
    id: "databases",
    title: "DATABASE",
    tone: "amber",
    items: ["PostgreSQL", "SQLite"],
  },
  {
    id: "ai",
    title: "AI_MACHINE_LEARNING",
    tone: "green",
    span: "wide",
    items: [
      "Computer Vision",
      "YOLOv8",
      "OpenCV",
      "Model Training",
      "Image Annotation",
      "Label Studio",
      "Generative AI",
      "Large Language Models (LLMs)",
      "RAG",
      "Embeddings",
      "Vector Databases",
      "Semantic Search",
    ],
  },
  {
    id: "tools",
    title: "DEVELOPMENT_TOOLS",
    tone: "neutral",
    span: "full",
    items: ["Git", "GitLab", "Postman", "Grafana", "MQTT", "Google Colab", "Docker"],
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "Hailiot Technologies (formerly Epsum Labs), Bhubaneswar.",
    period: "Oct 2025 – Present",
    responsibilities: [
      "Developed and optimized Django backend modules and REST APIs using Django ORM.",
      "Enhanced the Maithan Ispat ERP System by fixing production bugs and implementing new business features.",
      "Updated frontend components using Preact, HTML, CSS, and Bootstrap.",
      "Performed image annotation and dataset validation using Label Studio for YOLOv8 models.",
    ],
    technologies: ["Django", "Django ORM", "REST APIs", "Preact", "Bootstrap", "Label Studio", "YOLOv8"],
  },
  {
    role: "Software Engineer Intern",
    company: "Epsum Labs Pvt. Ltd.",
    period: "May 2025 – Sep 2025",
    responsibilities: [
      "Developed real-time monitoring dashboards using Grafana and PostgreSQL.",
      "Worked with MQTT data pipelines for real-time industrial data transmission and visualization.",
      "Built responsive user interfaces using HTML, CSS, and Bootstrap.",
      "Gained hands-on experience in Django, Django REST Framework, React, and REST API development.",
    ],
    technologies: ["Grafana", "PostgreSQL", "MQTT", "Django", "Django REST Framework", "React"],
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  department: "Computer Science and Engineering",
  school: "Trident Academy of Technology, Bhubaneswar",
  period: "2021 – 2025",
  cgpa: "7.51",
  scale: "10.0",
};

export const projects = [
  {
    id: "visionguard",
    service: "SERVICE_01",
    title: "DocuMind AI – Intelligent Document Assistant ",
    visual: "rag",
    contributions: [
      "Developed a full-stack AI assistant using React and FastAPI, implementing streaming chat responses using Server-Sent Events (SSE).",
      "Implemented PDF ingestion and document-based question answering using PyMuPDF and a Retrieval-Augmented Generation (RAG) pipeline.",
      "Structured backend components using Python, SQLAlchemy and SQLite to support application data and conversation workflows.",
    ],
    technologies: ["Python", "FastAPI", "React", "PyMuPDF", "SQLAlchemy", "SQLite"],
    github: "",
    demo: "",
  },
  {
    id: "industrial-ai",
    service: "SERVICE_02",
    title: "AI-Based Industrial Computer Vision System",
    visual: "vision",
    description:
      "An AI-powered computer vision system for real-time industrial object detection and workplace safety monitoring, including Ladle Tracking, Wheel Mould Detection, PPE and Smoke & Fire Detection.",
    contributions: [
      "Developed an AI-powered Computer Vision system using YOLOv8 for real-time industrial object detection and workplace safety monitoring.",
      "Built and trained custom object detection models for Ladle Tracking, Wheel Mould Detection, and Smoke & Fire Detection using industrial datasets.",
      "Performed image annotation using Label Studio for training YOLOv8 models for industrial object detection.",
    ],
    technologies: ["Python", "YOLOv8", "OpenCV", "PyTorch", "Label Studio", "Google Colab"],
    github: "",
    demo: "",
  },
  {
    id: "finance-tracker",
    service: "SERVICE_03",
    title: "Smart AI Finance Tracker with AI Assistant",
    visual: "finance",
    description:
      "A full-stack financial management application with user and transaction REST APIs, JWT authentication, machine learning-based expense categorization, budget prediction, an LLM-powered AI assistant, and voice interaction using speech-to-text.",
    contributions: [
      "Built a full-stack financial management application using Django REST Framework, React, and PostgreSQL.",
      "Implemented secure JWT Authentication and developed REST APIs for user and transaction management.",
      "Developed Machine Learning-based expense categorization, budget prediction, and an LLM-powered AI Assistant for financial queries.",
      "Enabled voice interaction using speech to text for seamless AI-powered user input.",
    ],
    technologies: ["Django REST Framework", "React", "PostgreSQL", "JWT", "Speech-to-Text"],
    github: "",
    demo: "",
  },
];

export const contact = {
  heading: "Let's Connect",
  text: "I am open to full stack and software engineering opportunities involving Django, REST APIs, React, PostgreSQL, and related product work.",
};
