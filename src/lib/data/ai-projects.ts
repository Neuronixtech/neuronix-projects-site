import type { Project } from "@/lib/types";

export const aiProjects: Project[] = [
  {
    slug: "handwritten-digit-recognition",
    title: "Handwritten Digit Recognition (CNN)",
    category: "ai-projects",
    tagline: "Deep learning classifier trained on MNIST with a live prediction demo",
    description:
      "A convolutional neural network that classifies handwritten digits, trained on the MNIST dataset with a simple web UI where you draw a digit and get a live prediction.",
    techStack: ["Python", "TensorFlow/Keras", "OpenCV", "Flask"],
    difficulty: "Beginner",
    features: [
      "CNN model trained and evaluated on MNIST",
      "Live drawable canvas for real-time prediction",
      "Model accuracy/loss plots included",
      "Well-documented training notebook",
      "Project report and viva Q&A notes",
    ],
  },
  {
    slug: "face-recognition-attendance-system",
    title: "Face Recognition Attendance System",
    category: "ai-projects",
    tagline: "Automated attendance marking using real-time face detection",
    description:
      "An attendance system that detects and recognizes registered faces from a webcam feed and automatically logs attendance with timestamps into a database.",
    techStack: ["Python", "OpenCV", "face_recognition", "SQLite"],
    difficulty: "Intermediate",
    features: [
      "Real-time face detection and recognition",
      "Automatic attendance logging with timestamps",
      "Simple admin panel to register new faces",
      "Exportable attendance reports (CSV)",
      "Project report and demo video script",
    ],
  },
  {
    slug: "sentiment-analysis-social-media",
    title: "Sentiment Analysis on Social Media Data",
    category: "ai-projects",
    tagline: "NLP pipeline that classifies text as positive, negative or neutral",
    description:
      "An NLP project that scrapes or ingests social media/text data and classifies sentiment using a trained model, with a dashboard to visualize results.",
    techStack: ["Python", "NLTK/spaCy", "Scikit-learn", "Streamlit"],
    difficulty: "Intermediate",
    features: [
      "Text preprocessing and feature extraction pipeline",
      "Trained sentiment classification model",
      "Interactive Streamlit dashboard for results",
      "Word cloud and sentiment distribution charts",
      "Full report explaining methodology",
    ],
  },
  {
    slug: "ai-chatbot-college-enquiry",
    title: "AI Chatbot for College Enquiry",
    category: "ai-projects",
    tagline: "Intent-based chatbot that answers common student/admission queries",
    description:
      "A rule-based and NLP-assisted chatbot that answers frequently asked college enquiry questions (admissions, fees, courses) through a chat widget.",
    techStack: ["Python", "NLTK", "Flask", "React"],
    difficulty: "Beginner",
    features: [
      "Intent classification for common queries",
      "Chat widget frontend built in React",
      "Easily editable intents/response dataset",
      "Fallback-to-human flow for unmatched queries",
      "Setup guide and report included",
    ],
  },
  {
    slug: "crop-disease-detection",
    title: "Plant/Crop Disease Detection using Image Classification",
    category: "ai-projects",
    tagline: "CNN-based leaf image classifier for early disease detection",
    description:
      "A deep learning model that classifies plant leaf images to detect common crop diseases, aimed at helping farmers identify issues early via a simple upload interface.",
    techStack: ["Python", "TensorFlow/Keras", "CNN", "Flask"],
    difficulty: "Intermediate",
    features: [
      "CNN trained on labeled leaf image dataset",
      "Image upload and instant prediction UI",
      "Confusion matrix and accuracy report",
      "Disease information shown alongside prediction",
      "Full documentation and report",
    ],
  },
  {
    slug: "resume-screening-nlp",
    title: "AI Resume Screening & Ranking System",
    category: "ai-projects",
    tagline: "NLP tool that ranks resumes against a job description",
    description:
      "An NLP-based tool that parses resumes (PDF/DOCX), extracts key skills/experience, and ranks candidates against a given job description using similarity scoring.",
    techStack: ["Python", "spaCy", "Scikit-learn", "Streamlit"],
    difficulty: "Intermediate",
    features: [
      "Resume parsing from PDF/DOCX files",
      "Skill and keyword extraction",
      "Similarity-based ranking against job description",
      "Bulk upload and ranked results table",
      "Report covering approach and limitations",
    ],
  },
  {
    slug: "traffic-sign-recognition",
    title: "Traffic Sign Recognition using Deep Learning",
    category: "ai-projects",
    tagline: "CNN model for classifying road traffic signs, built for driver-assist use cases",
    description:
      "A deep learning model trained to classify traffic sign images, demonstrating a core building block of driver-assistance and autonomous vehicle systems.",
    techStack: ["Python", "TensorFlow/Keras", "CNN", "OpenCV"],
    difficulty: "Intermediate",
    features: [
      "CNN trained on a labeled traffic sign dataset",
      "Real-time prediction from image/video input",
      "Accuracy and confusion matrix visualizations",
      "Notebook with training walkthrough",
      "Report and presentation slides included",
    ],
  },
  {
    slug: "movie-recommendation-system",
    title: "Movie Recommendation System",
    category: "ai-projects",
    tagline: "Collaborative and content-based filtering recommender with a web demo",
    description:
      "A recommendation engine that suggests movies using collaborative filtering and content-based similarity, presented through an interactive search-and-recommend web app.",
    techStack: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    difficulty: "Beginner",
    features: [
      "Content-based and collaborative filtering models",
      "Interactive search-and-recommend interface",
      "Dataset preprocessing and EDA notebook",
      "Evaluation metrics for recommendation quality",
      "Report and viva preparation notes",
    ],
  },
  {
    slug: "fake-news-detection",
    title: "Fake News Detection using NLP",
    category: "ai-projects",
    tagline: "Text classification model that flags likely fake news articles",
    description:
      "An NLP classification project that trains on labeled news articles to predict whether a given article is likely real or fake, with a simple check-an-article web interface.",
    techStack: ["Python", "NLTK", "Scikit-learn", "Flask"],
    difficulty: "Intermediate",
    features: [
      "Text vectorization and classification pipeline",
      "Web interface to check any pasted article",
      "Model comparison (Logistic Regression, Naive Bayes, etc.)",
      "Accuracy and evaluation report",
      "Full source code with comments",
    ],
  },
  {
    slug: "ai-powered-expense-tracker",
    title: "AI-Powered Smart Expense Tracker",
    category: "ai-projects",
    tagline: "Expense tracker that auto-categorizes transactions using ML",
    description:
      "A personal finance web app that automatically categorizes expenses from transaction descriptions using a trained text classification model, plus spending analytics.",
    techStack: ["Python", "Scikit-learn", "React", "Node.js"],
    difficulty: "Intermediate",
    features: [
      "ML model for auto-categorizing transactions",
      "Expense entry and monthly analytics dashboard",
      "Charts for category-wise spending trends",
      "REST API backend with database storage",
      "Report and setup documentation",
    ],
  },
];
