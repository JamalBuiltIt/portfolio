import React, { useState } from "react";
import "./css/about.css";

export default function About() {
  const [rating, setRating] = useState(0);

  return (
    <div
      className="about-page"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "4rem",
        padding: "4rem 6rem",
        lineHeight: "1.8",
        backgroundColor: "rgba(255, 255, 255, 0.02)",
      }}
    >
      {/* LEFT COLUMN */}
      <div
        className="left-column"
        style={{
          flex: 1,
          maxWidth: "48%",
          fontFamily: "'Georgia', serif",
          marginTop: "2rem",
          textAlign: "justify",
        }}
      >
        <div className="experience-container" style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem" }}>
          Education
        </div>
        <p style={{ marginBottom: "2rem" }}>
          <strong>Bethune-Cookman University</strong>, Daytona Beach, FL —{" "}
          <em>B.S. Computer Information Systems</em> <br />
          <span style={{ fontSize: ".9rem" }}>Aug 2019 - May 2024</span>
        </p>

        <div className="experience-container" style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem" }}>
          Skills
        </div>

        {[
          ["React", "Functional & class components, JSX, props, state, hooks (useState, useEffect, useRef, useContext)"],
          ["Routing", "React Router for SPA navigation"],
          ["State Management", "Context API, Redux, Redux Toolkit"],
          ["API Integration", "REST & GraphQL APIs using Fetch and Axios"],
          ["Styling", "CSS, SCSS, CSS Modules, Styled-Components, responsive design"],
          ["Performance Optimization", "React.memo, useMemo, useCallback, lazy loading"],
          ["Testing", "Jest, React Testing Library, Cypress"],
          ["Tooling", "npm/yarn, Webpack/Vite, Babel, ESLint, Prettier"],
          ["Accessibility & UX", "Semantic HTML, ARIA roles, cross-browser compatibility"],
        ].map(([title, desc]) => (
          <p key={title} style={{ marginBottom: "1rem" }}>
            <strong>{title}:</strong> {desc}
          </p>
        ))}

        <section
          className="reviews"
          style={{
            marginTop: "3rem",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "1.5rem",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>Leave a Rate!</h2>
          <label>
            Rating:
            <select
              value={rating}
              onChange={(e) => setRating(parseInt(e.target.value))}
              style={{
                marginLeft: "0.5rem",
                padding: "0.3rem",
                borderRadius: "5px",
              }}
            >
              <option value={0}>Select</option>
              <option value={1}>1 ⭐</option>
              <option value={2}>2 ⭐⭐</option>
              <option value={3}>3 ⭐⭐⭐</option>
              <option value={4}>4 ⭐⭐⭐⭐</option>
              <option value={5}>5 ⭐⭐⭐⭐⭐</option>
            </select>
          </label>
          <p style={{ marginTop: "0.5rem" }}>
            Your Rating: {rating > 0 ? `${rating} ⭐` : "No rating yet"}
          </p>
        </section>
      </div>

    {/* RIGHT COLUMN */}
<div
  className="right-column"
  style={{
    flex: 1,
    maxWidth: "48%",
    fontFamily: "'Georgia', serif",
    textAlign: "justify",
  }}
>
  <img
    class="profile-picture"
    src="/profilePicture.png"
    alt="Profile"
    style={{
      maxWidth: "15rem",    // original max size
      height: "auto",       // maintain aspect ratio
      objectFit: "cover",
      borderRadius: "10px",
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)",
      display: "block",
      margin: "5rem auto 2rem auto", // top 5rem, bottom 2rem
    }}
  />


        <div
          className="experience-container"
          style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem" }}
        >
          Professional Summary
        </div>
        <p style={{ marginBottom: "2rem" }}>
          Motivated and detail-oriented <strong>Junior React Developer</strong>{" "}
          with a <strong>B.S. in Computer Information Systems</strong> from
          Bethune-Cookman University. Passionate about building intuitive and
          responsive web applications using modern JavaScript frameworks. Skilled
          in frontend development with React, state management, and API
          integration. Demonstrates a strong understanding of UI/UX principles,
          accessibility, and performance optimization. Eager to contribute to
          innovative teams and grow through continuous learning and collaboration.
        </p>

        <div
          className="experience-container"
          style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem" }}
        >
          Technical Tools
        </div>
        <ul
          style={{
            listStyleType: "square",
            paddingLeft: "1.4rem",
            marginBottom: "2rem",
          }}
        >
            <li>React.js, Node.js, Express.js</li>
            <li>Firebase, MongoDB, PostgreSQL</li>
            <li>Vite, Webpack, Babel</li>
            <li>Git, GitHub, GitLab</li>
            <li>VS Code, npm/yarn</li>
            <li>Figma, Adobe XD, Canva</li>
            <li>REST & GraphQL APIs</li>
            <li>Redux, Zustand, Context API</li>
            <li>Axios, Fetch, JSON</li>
            <li>Jest, React Testing Library</li>
            <li>Netlify, Vercel, Render</li>
            <li>Chrome DevTools, Postman</li>
        </ul>
      </div>
    </div>
  );
}
