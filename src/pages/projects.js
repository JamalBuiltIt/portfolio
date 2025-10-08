// src/pages/Projects.js
import React from "react";
import "./css/projects.css";

const projectsData = [
  {
    image: "/RPS-Screenshot.png", // ✅ use public folder reference
    title: "Rock Paper Scissors Game",
    description:
      "A real-time multiplayer Rock Paper Scissors game built with React with real-time function via backend and web sockets (Socket.IO).",
    link: "https://rps-frontend.onrender.com",
    github: "https://github.com/JamalBuiltIt/RockPS",
  },

  {
    image: "/HH-Screenshot.png",
    title: "Helping Hand donation page",
    description: "A mock donation page consisting of a cashapp QR Code for payment acceptance",
    link: "https://helpinghandamerica.onrender.com",
    github: "https://github.com/JamalBuiltIt/helpinghand",
  },

  {
    image: "/FR-screenshot.png",
    title: "Random Fact App",
    description: "Random fact displaying API usage. The app gives random facts on button click",
    link: "https://factorando.onrender.com/",
    github: "https://github.com/JamalBuiltIt/factorando",
  },

  {
    image: "/TA-Screenshot.png",
    title: "To-Do List",
    description: "To-do list app with dark mode toggle and drag and drop. Also includes a progress bar",
    link: "https://todoapp-zqwr.onrender.com",
    github: "https://github.com/JamalBuiltIt/todo",
  },
];

export default function Projects() {
  return (
    <div className="projects-page">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project, idx) => (
          <div key={idx} className="project-card">
            <img src={project.image} alt={project.title} className="project-image" />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View Project
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View Github
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
