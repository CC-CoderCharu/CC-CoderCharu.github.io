// Verified profile, project, skill, and leadership data from GitHub (CC-CoderCharu) and public GDG records.
// You can add any additional LinkedIn-only experiences, skills, or certificates directly to these arrays.

const PORTFOLIO_DATA = {
  projects: [
    {
      title: "Multimodal Fake News Detection",
      category: "ai",
      badge: "Deep Learning · Research",
      description:
        "Implementation of the research paper 'Interpreting Multimodal Fake News Detection Models: An Experimental Study of Performance Factors and Modality Contributions', featuring preprocessed data pipelines and model training.",
      tech: ["Python", "Jupyter Notebook", "Deep Learning", "Multimodal AI"],
      url: "https://github.com/CC-CoderCharu/Multimodal_Fake_News_Detection",
      featured: true,
    },
    {
      title: "Subway Surfers Gesture Control",
      category: "ai",
      badge: "Computer Vision",
      description:
        "Real-time webcam-based game controller using hand tracking to detect Left, Right, Jump, and Duck gestures via keyboard emulation—running smoothly on CPU with zero controller needed.",
      tech: ["Python", "OpenCV", "MediaPipe", "Pynput", "TFLite"],
      url: "https://github.com/CC-CoderCharu/SubwaySurfers-GestureControl",
      featured: true,
    },
    {
      title: "AI/ML Image Classification",
      category: "ai",
      badge: "GDG Open Challenge",
      description:
        "End-to-end image classification workflow built in Jupyter Notebook using Python and TensorFlow for training and evaluating visual recognition models.",
      tech: ["Python", "TensorFlow", "Jupyter Notebook"],
      url: "https://github.com/CC-CoderCharu/AI-ML-3-Image-Classification",
      featured: false,
    },
    {
      title: "Student Performance Prediction",
      category: "ai",
      badge: "Machine Learning",
      description:
        "Predictive machine learning system analyzing student academic metrics from structured CSV datasets, complete with source code, analysis report, and presentation.",
      tech: ["Python", "Machine Learning", "Jupyter Notebook", "Data Analysis"],
      url: "https://github.com/CC-CoderCharu/Student-Performance-Prediction-System-using-Machine-Learning",
      featured: false,
    },
    {
      title: "DripDrop",
      category: "web",
      badge: "Google Devs Sprint '25",
      description:
        "Rapid-prototyped web application created during the Google Devs Sprint '25 Hackathon, featuring clean semantic HTML and custom styling.",
      tech: ["HTML5", "CSS3", "Hackathon"],
      url: "https://github.com/CC-CoderCharu/DripDrop",
      featured: false,
    },
    {
      title: "TimeBank",
      category: "web",
      badge: "Google Devs Sprint '25",
      description:
        "Collaborative concept and prototype built for the Google Devs Sprint '25 Hackathon focused on community time-exchange workflows.",
      tech: ["Web", "Hackathon", "Collaboration"],
      url: "https://github.com/CC-CoderCharu/TimeBank",
      featured: false,
    },
    {
      title: "Hospital DBMS",
      category: "systems",
      badge: "Database Systems",
      description:
        "Structured Database Management System designed for hospital administration, patient records, and relational data workflows.",
      tech: ["DBMS", "SQL", "Database Design"],
      url: "https://github.com/CC-CoderCharu/Hospital-DBMS",
      featured: false,
    },
    
    /*{
      title: "MongoDB Training & DevOps Labs",
      category: "systems",
      badge: "Training & Labs",
      description:
        "Hands-on database exercises from FACE Prep MongoDB Summer Training alongside DevOps lab implementations and Java DSA stack modules.",
      tech: ["MongoDB", "DevOps", "Java", "HTML"],
      url: "https://github.com/CC-CoderCharu/MongoDB_24BCE7597_Charu",
      featured: false,
    },*/
  ],

  experience: [
    {
      role: "Design Team Lead",
      organization: "Google Developer Groups (GDG) on Campus VIT-AP",
      period: "Current",
      type: "Leadership",
      summary:
        "Leading visual design, event creative direction, and community branding for campus tech talks, workshops, and hackathons at VIT-AP.",
      tags: ["UI/UX Design", "Branding", "Community Leadership"],
    },
    {
      role: "Hackathon Builder — Sprint '25",
      organization: "Google Developer Groups Sprint '25 Hackathon",
      period: "2025",
      type: "Hackathon",
      summary:
        "Designed and built rapid prototypes (DripDrop & TimeBank) under sprint constraints, collaborating across ideation, UI, and front-end execution.",
      tags: ["Rapid Prototyping", "HTML/CSS", "Teamwork"],
    },
    {
      role: "MongoDB Summer Trainee",
      organization: "FACE Prep",
      period: "Summer Training",
      type: "Training",
      summary:
        "Completed hands-on NoSQL database training covering MongoDB document modeling, queries, and practical lab exercises.",
      tags: ["MongoDB", "NoSQL", "Data Modeling"],
    },
    {
      role: "Add LinkedIn Experience",
      organization: "Sync directly from linkedin.com/in/charu-shieja-maurya",
      period: "Optional Slot",
      type: "Customizable",
      isPlaceholder: true,
      summary:
        "LinkedIn details could not be auto-fetched without sign-in. Share your LinkedIn experience text or edit data.js to display internships or additional club roles here.",
      tags: ["Edit in data.js"],
    },
  ],

  skills: [
    {
      group: "AI / ML & Computer Vision",
      accent: "crimson",
      items: ["TensorFlow", "TensorFlow Lite", "OpenCV", "MediaPipe", "Jupyter Notebook", "Multimodal Deep Learning", "Predictive Modeling"],
    },
    {
      group: "Languages & Web",
      accent: "violet",
      items: ["Python", "Java", "HTML5", "CSS3", "SQL", "Pynput"],
    },
    {
      group: "Databases & Tooling",
      accent: "cyan",
      items: ["MongoDB", "Relational DBMS", "Git & GitHub", "DevOps Fundamentals"],
    },
    {
      group: "Design & Leadership",
      accent: "crimson",
      items: ["UI/UX Design", "Visual Branding", "Hackathon Prototyping", "Technical Presentations", "Team Leadership"],
    },
  ],

  certificates: [
    {
      title: "MongoDB Summer Training",
      issuer: "FACE Prep",
      status: "Verified via GitHub",
      detail: "Completed MongoDB training curriculum and practical lab exercises (MongoDB_24BCE7597_Charu).",
    },
    {
      title: "Google Devs Sprint '25 Hackathon",
      issuer: "Google Developer Groups",
      status: "Verified via GitHub",
      detail: "Participated and shipped DripDrop & TimeBank hackathon projects.",
    },
    {
      title: "GDG Open Challenge — AI/ML",
      issuer: "Google Developer Groups",
      status: "Verified via GitHub",
      detail: "Built TensorFlow image classification pipeline (AI-ML-3-Image-Classification).",
    },
    {
      title: "Add LinkedIn Certificates",
      issuer: "Your LinkedIn Profile",
      status: "Ready to Populate",
      isPlaceholder: true,
      detail: "Paste your certificate titles, issuers, and dates from LinkedIn (or update certificates in data.js) to feature all your credentials here.",
    },
  ],
};
