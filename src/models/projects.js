import faceTagImage from "../assets/projects/facetag.webp";
import dwarfUrlImage from "../assets/projects/dwarfurl.webp";
import faceMaskImage from "../assets/projects/facemask.webp";
import suicidalTextImage from "../assets/projects/suicidal-text.webp";

const projects = [
  {
    title: "FaceTag",
    content:
      "A face recognition-based attendance system, capable of performing 1,000 comparisons per second, ensuring rapid and accurate attendance tracking.",
    imageUrl: faceTagImage,
    gitUrl: "https://github.com/Rishabh3112002/FaceTag",
  },
  {
    title: "DwarfURL",
    content:
      "DwarfURL streamlines link-sharing by automatically condensing lengthy URLs into concise, user-friendly links. With customization options and seamless integration across various platforms, it enhances user experience, saves time, and provides basic analytics for tracking link performance.",
    imageUrl: dwarfUrlImage,
    gitUrl: "https://github.com/Rishabh3112002/DwarfURL",
  },
  {
    title: "Face Mask Detection",
    content:
      "Employing computer vision and deep learning, the face mask detection project automatically identifies mask-wearing individuals in images or videos, aiding in enforcing face mask regulations across various settings, ensuring public health compliance.",
    imageUrl: faceMaskImage,
    gitUrl: "https://github.com/Rishabh3112002/face_mask_detection",
  },
  {
    title: "Suicidal Text Classification",
    content:
      "Suicidal text classification involves using natural language processing and machine learning to identify text or social media posts that indicate suicidal thoughts or behaviors, aiding in early intervention and mental health support.",
    imageUrl: suicidalTextImage,
    gitUrl: "https://github.com/Rishabh3112002/suicidal-text-detection-api",
  },
];

export default projects;
