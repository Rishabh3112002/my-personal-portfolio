const experiences = [
  {
    company: "Mantika",
    role: "Software Engineer (Part-time)",
    location: "Remote, Australia",
    content: [
      "Sped up a preprocessor by 3 to 5 times by replacing a costly NumPy call.",
      "Improved fraud detection accuracy by about 10% for a major e-commerce client by automating data collection in BigQuery.",
      "Unified tracing across two production services by migrating them to OpenTelemetry, with export to both New Relic and Datadog.",
      "Removed duplicated fraud and risk preprocessing logic by porting legacy Python functions to a shared graph-based pipeline.",
    ],
    duration: "May 2025 - October 2026",
  },
  {
    company: "Mantika",
    role: "Software Engineer",
    location: "Dubai, UAE",
    content: [
      "Powered a property similarity recommender by designing and training a floor plan embedding model with triplet loss, shipped on ONNX.",
      "Segmented floor plans into rooms and structural components by developing a PyTorch model.",
      "Turned scattered property listings into structured, model-ready data by building a pipeline that automates scraping, cleaning and embedding.",
    ],
    duration: "September 2024 - January 2025",
  },
  {
    company: "Xane AI",
    role: "AI Engineer (promoted from intern)",
    location: "Gurugram, India",
    content: [
      "Cut model training setup from about half a day to one click by building a no-code pipeline that provisions GPU servers, trains, and deploys to AWS Lambda. It became the company's standard way to train models.",
      "Halved hosting costs compared with EC2 by using ONNX to shrink object detection models enough to run on AWS Lambda.",
      "Reached 96% accuracy reading seven-segment displays in real-world conditions, including skewed and low-quality images, by building an OCR model from scratch.",
      "Reached 92.68% accuracy in signature verification by developing a dedicated verification model.",
    ],
    duration: "August 2022 - July 2024",
  },
  {
    company: "CASS AIOT",
    role: "Computer Vision Intern",
    location: "Remote, India",
    content: [
      "Achieved 96.95% accuracy in object tracking and line-crossing detection by building and training custom computer vision models.",
      "Reached 93% accuracy in crate detection and item counting by taking a model from design through to deployment.",
    ],
    duration: "March 2022 - June 2022",
  },
];

export default experiences;