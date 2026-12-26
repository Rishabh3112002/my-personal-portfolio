import stuverseImage from "../assets/projects/stuverse.webp";
import gearGptImage from "../assets/projects/geargpt.webp";
import forgImage from "../assets/projects/forg.webp";
import poseImage from "../assets/projects/pose.webp";

const projects = [
  {
    title: "Stuverse",
    content:
      "A student opportunities app built with a university team. I designed the backend and built most of the React Native frontend, ranking each feed with pgvector embeddings and user interactions. Stress tested with 5,000 simulated users on an 8GB MacBook Air, with a 500ms refresh latency.",
    tech: ["FastAPI", "PostgreSQL", "pgvector", "React Native", "Docker"],
    imageUrl: stuverseImage,
    liveUrl: "https://stuverse-app.com/",
    gitUrl: "",
  },
  {
    title: "Enhancing Exercise Form",
    content:
      "A published IEEE paper I co-authored on using pose estimation to correct exercise form in real time.",
    tech: ["Computer Vision", "Pose Estimation", "IEEE Publication"],
    imageUrl: poseImage,
    liveUrl: "https://ieeexplore.ieee.org/abstract/document/10522133",
    liveLabel: "Read paper",
    gitUrl: "",
  },
  {
    title: "GearGPT",
    content:
      "A GPT-style language model that writes short stories, trained on the ROCStories dataset. I wrote the transformer from scratch in PyTorch to understand how language models work under the hood.",
    tech: ["Python", "PyTorch"],
    imageUrl: gearGptImage,
    liveUrl: "",
    gitUrl: "",
  },
  {
    title: "forg",
    content:
      "A command-line tool that sets up a new Python project in one command, with a clean src layout and an optional PostgreSQL or MySQL database. Built on top of uv and published on npm as forg-cli.",
    tech: ["Node.js", "uv", "npm"],
    imageUrl: forgImage,
    liveUrl: "https://www.npmjs.com/package/forg-cli",
    gitUrl: "https://github.com/Rishabh3112002/forg",
  },
];

export default projects;