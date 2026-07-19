/**
 * portfolioData.js
 * 
 * This file serves as the single source of truth for all content across the portfolio.
 * To populate your website with real content, simply fill in the details below.
 * The UI components are built to automatically render this data.
 */

export const personalInfo = {
  name: "Keerthi N", 
  image: "/profile.png", // Path to your profile image (e.g., "/profile.jpg")
  title: "", // E.g., "Machine Learning Engineer"
  subtitle: "", // E.g., "Building intelligent systems that solve real-world problems."
  aboutText: [
    // Add paragraphs describing yourself, your background, and your interests.
    // E.g., "I am a graduate student specializing in Deep Learning..."
  ],
  socials: {
    github: "", // E.g., "https://github.com/username"
    linkedin: "", // E.g., "https://linkedin.com/in/username"
    twitter: "", // E.g., "https://twitter.com/username"
    email: "", // E.g., "mailto:hello@example.com"
    resume: "/resume.pdf" // Path to your resume PDF (e.g., "/resume.pdf")
  }
};

export const skills = [
  /* E.g.,
  {
    category: "Languages",
    items: ["Python", "R", "SQL", "C++", "JavaScript"]
  },
  {
    category: "Machine Learning & AI",
    items: ["PyTorch", "TensorFlow", "Scikit-Learn", "Hugging Face", "Keras"]
  }
  */
];

export const projects = [
  {
    title: "Agentic AutoML Platform",
    description: "Developed an AI-powered AutoML platform for automated data preprocessing, EDA, model training, evaluation, and visualization. Integrated an LLM-based assistant using Ollama to generate dataset insights and explain model predictions.",
    technologies: ["Python", "Streamlit", "Scikit-learn", "Plotly", "Ollama"],
    image: "/projects/automl.png",
    githubUrl: "https://github.com/keerthi-180205/autonomous-data-analytics-system.git",
    featured: true
  },
  {
    title: "Java Teaching RAG Assistant",
    description: "Built a Java RAG-based AI Teaching Assistant that converts Java course videos into an intelligent knowledge base, providing accurate answers with semantic retrieval and lecture timestamp references for efficient learning.",
    technologies: ["Python", "FastAPI", "Streamlit", "Whisper", "Ollama"],
    image: "/projects/java_rag.png",
    githubUrl: "https://github.com/keerthi-180205/rag-based-question-answering-system.git",
    featured: true
  },
  {
    title: "Data Analytics Portfolio",
    description: "Conducted EDA on Titanic, Netflix, California Housing, and Restaurant datasets. Applied data cleaning, statistical analysis, and visualization to derive actionable insights.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Plotly"],
    image: "/projects/analysis.png",
    githubUrl: "https://github.com/keerthi-180205/data-analysis-portfolio.git",
    featured: true
  }
];

export const experience = [
  {
    role: "Machine Learning Intern",
    company: "Artsy Technologies",
    location: "Mysuru, India",
    period: "April 2026 – Present",
    description: [
      "Developed and evaluated machine learning models using Python and Scikit-learn on real-world datasets.",
      "Performed data cleaning, preprocessing, feature engineering, and exploratory data analysis to improve model performance.",
      "Collaborated on AI solutions by generating insights through visualization and statistical analysis."
    ],
    technologies: ["Python", "Scikit-learn", "Data Analysis", "Machine Learning"]
  },
  {
    role: "Content Creator – Coding Kannadiga",
    company: "YouTube",
    location: "India",
    period: "2026 – Present",
    description: [
      "Created and published programming tutorials focusing on Java, problem solving, and core computer science concepts.",
      "Designed and explained mini-projects to demonstrate real-world application of programming concepts.",
      "Built structured learning content to simplify complex topics for beginners and intermediate learners.",
      "Consistently improved content delivery and engagement through practical coding examples."
    ],
    technologies: ["Java", "Content Creation", "Teaching", "Video Editing"]
  }
];

export const openSource = [
  /* E.g.,
  {
    repoName: "Library Name",
    description: "A lightweight, robust Python library for hyperparameter optimization.",
    role: "Creator & Maintainer", // or "Contributor"
    stars: 128,
    forks: 34,
    url: "https://github.com/..."
  }
  */
];

export const blogPosts = [
  /* E.g.,
  {
    title: "Understanding PyTorch Autograd Under the Hood",
    date: "July 15, 2026",
    readTime: "8 min read",
    excerpt: "A deep dive into how PyTorch builds computational graphs and calculates gradients dynamically during backpropagation.",
    tags: ["Deep Learning", "PyTorch", "AI Engineering"],
    url: "/blog/pytorch-autograd"
  }
  */
];

export const contactInfo = {
  email: "keerthi.narayan1980@gmail.com", // E.g., "contact@yourdomain.com"
  location: "Mysuru, India", // E.g., "San Francisco, CA"
  linkedin: "https://www.linkedin.com/in/keerthi-n-6402172b3/", // LinkedIn profile URL
  github: "https://github.com/keerthi-180205", // GitHub profile URL
  twitter: "https://x.com/Keerthi180205" // Twitter/X profile URL
};
