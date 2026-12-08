export const SITE = "https://adhyanagrawal.dev"; // TODO: replace with your real domain
export const p = {
  name: "Adhyan Agrawal", role: "Software Engineer | Java Backend Developer", location: "Chennai, Tamil Nadu, India",
  email: "adhyanagarwal490@gmail.com", phone: "+91 92622 77235",
  linkedin: "https://www.linkedin.com/in/adhyanagarwal/", github: "https://github.com/simply-adhyan",
  summary: "Java backend developer with 1+ year of professional experience building REST APIs and payment workflows using Java, Spring Boot, JPA/Hibernate, and PostgreSQL. Experienced in API integration, transaction validation, encryption/decryption, defect resolution, and QA coordination.",
};
export const experience = [
  { org: "Tata Consultancy Services (TCS)", title: "Systems Engineer | Java Backend Developer", when: "Jul 2025 – Present", where: "Chennai, Tamil Nadu", context: "SBI ePay / YONO 2.0 payment workflows",
    bullets: ["Developed 8 production REST APIs using Java, Spring Boot, and JPA/Hibernate for payment initiation, verification, status, and redirection workflows.",
      "Developed PushResponse and DoubleVerification flows across backend-to-backend and frontend-to-backend integrations, including backend re-verification to prevent payment failures.",
      "Identified an RRN uniqueness defect caused by redundant database calls; traced the transaction flow, implemented the fix, and coordinated the urgent merge before testing.",
      "Implemented custom encryption/decryption and secure key retrieval using JISA with GemFire command logic; resolved Node.js redirection issues and supported QA integration, defect resolution, and knowledge transfer."] },
  { org: "Celebal Technologies", title: "Data Science Intern", when: "Jun 2024 – Aug 2024", where: "Remote", context: "Plant-pathology image classification",
    bullets: ["Built a plant-pathology image classification pipeline using OpenCV, HOG/LBP feature extraction, SVM, and Random Forest, achieving up to 85% accuracy."] },
];
export const projects = [
  { name: "Payment & Order Processing System", stack: ["Java", "Spring Boot", "PostgreSQL", "Apache Kafka"], href: "",
    bullets: ["REST APIs for order creation and payment processing with request validation, transaction state management, and PostgreSQL persistence.",
      "Idempotent payment processing using unique transaction/reference identifiers to prevent duplicate requests and inconsistent payment states.",
      "Apache Kafka for asynchronous payment events with consumer-based processing, retry handling, and failure-state management.",
      "JWT authentication, centralized exception handling, JUnit/Mockito tests, and Swagger/OpenAPI documentation."] },
  { name: "Real-Time Chat Application", stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"], href: "https://github.com/simply-adhyan/Chat-App",
    bullets: ["Real-time messaging with JWT authentication, bcrypt password hashing, protected routes, and MongoDB message persistence.",
      "Socket.IO messaging and online/offline presence, with client-side state in Zustand.",
      "Media uploads, user profiles, unread-message handling, and conversation management."] },
];
export const more = [{ name: "CampusCritique", stack: "JavaScript" }, { name: "Movie Recommendation System", stack: "Python / ML" }];
export const skills: Record<string, string[]> = {
  Languages: ["Java", "Python", "SQL", "JavaScript"],
  Backend: ["Spring Boot", "JPA", "Hibernate", "REST APIs", "Node.js", "Express.js"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB"],
  "Messaging & Tools": ["Apache Kafka", "Git", "JFrog", "Socket.IO"],
  Frontend: ["React.js", "HTML", "CSS"],
  "Core CS": ["OOP", "DBMS", "Data Structures & Algorithms"],
};
export const certs = [
  { issuer: "HackerRank", items: ["Software Engineer Intern Certificate (ID: f1dcf1add8b4)", "SQL (Intermediate)", "Java (Basic)", "Problem Solving (Basic)", "Python"] },
  { issuer: "AWS Academy", items: ["Graduate: Introduction to Cloud"] },
  { issuer: "DeepLearning.AI", items: ["ChatGPT Prompt Engineering for Developers"] },
];
export const education = { school: "Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar", degree: "B.Tech in Computer Science and Technology", when: "2021 – 2025", cgpa: "8.62 / 10.0" };
export const faqs = [
  { q: "Is Adhyan available for hire?", a: "Yes. Adhyan is targeting SDE-1 Backend roles and is open to opportunities. Email adhyanagarwal490@gmail.com." },
  { q: "What is Adhyan's tech stack?", a: "Java, Spring Boot, JPA/Hibernate, PostgreSQL, Apache Kafka and REST APIs, with working knowledge of Node.js, React.js, MongoDB and Python." },
  { q: "What payment experience does he have?", a: "At TCS he built 8 production REST APIs for SBI ePay / YONO 2.0, including PushResponse and DoubleVerification flows and encryption/decryption." },
  { q: "Where is he based?", a: "Chennai, Tamil Nadu, India." },
];
