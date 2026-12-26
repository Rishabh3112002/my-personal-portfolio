const experiences = [
  {
    company: "Mantika",
    role: "Software Engineer (Part-time)",
    content: [
      "Eliminated duplicated logic across fraud and risk preprocessing for a major e-commerce client by porting legacy Python functions to a shared graph-based pipeline.",
      "Enabled dual export of telemetry to New Relic and Datadog by migrating observability from New Relic to OpenTelemetry.",
      "Supplied integration tests with realistic seed data by building a PostgreSQL database subsetting tool.",
    ],
    duration: "May 2025 - October 2026",
  },
  {
    company: "Mantika",
    role: "Software Engineer",
    content: [
      "Enabled similarity search across floor plans by designing and training an embedding model with triplet loss, shipped on ONNX for optimised inference.",
      "Segmented floor plans into rooms and structural components by developing a PyTorch-based model.",
      "Turned unstructured property data into structured, embedded inputs for an AI-powered property comparison app by building an interactive data orchestration pipeline.",
      "Standardised property data into consistent JSON for downstream processing by automating web scraping.",
    ],
    duration: "September 2024 - January 2025",
  },
  {
    company: "Xane AI",
    role: "AI Engineer",
    content: [
      "Cut model training setup from about half a day to a single click by building a no-code pipeline that provisions GPU servers, trains, and deploys to AWS Lambda. It became the company's standard way to train models.",
      "Reduced hosting costs by about 50% compared with EC2 by tuning object detection models and using ONNX to shrink them enough to run on AWS Lambda.",
      "Achieved 95.32% accuracy reading seven-segment displays, including skewed and low-quality images, by building an OCR model from scratch.",
      "Reached 92.68% accuracy in signature verification by developing a dedicated verification model.",
      "Improved document processing efficiency by 30% by engineering a content analysis model.",
    ],
    duration: "August 2022 - July 2024",
  },
  {
    company: "CASS AIOT",
    role: "Computer Vision Intern",
    content: [
      "Achieved 96.95% accuracy in object tracking and line-crossing detection by building and training custom computer vision models.",
      "Reached 93% accuracy in crate detection and item counting by designing a model and taking it from training through to deployment.",
      "Reduced implementation costs by 20% by optimising model training and cloud server configurations.",
    ],
    duration: "March 2022 - June 2022",
  },
];

export default experiences;