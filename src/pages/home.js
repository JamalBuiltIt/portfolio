// src/pages/Home.js
import React from "react";
import { Link } from "react-router-dom";
import "./css/home.css";

export default function Home() {
  return (
    <div className="home" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/galaxyBackground.jpg)`, }}>
      <section className="hero">
        <h1>Jamal Parker</h1>
        <p>Aspiring React Developer | Building Interactive Web Apps</p>
        <Link to="/projects" className="btn">View My Work</Link>
      </section>
    </div>
  );
}
