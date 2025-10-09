import React, { useState } from "react";
import "./css/about.css";

export default function About() {
  const [rating, setRating] = useState(0);

  return (
    
    <div
      className="about-page"
      style={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        padding: "2rem",
      }}
    >
      {/* LEFT COLUMN */}
      <div className="left-column" style={{ width: "50%" }}>

        <div className="experience-container">Education</div>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          Bethune-Cookman University Daytona-Beach, Fl -
          <span
            style={{
              fontSize: ".9rem",
              maxWidth: "22rem",
              fontStyle: "normal",
              fontFamily: "none",
              marginLeft: ".3rem",
            }}
          >
            B.S Computer Informations Systems<br />
            Aug 2019 - May 2024
          </span>
        </p>

        <div className="experience-container">Skills</div>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          React:
          <span
            style={{
              fontSize: "1rem",
              fontStyle: "normal",
              marginLeft: ".3rem",
              fontFamily: "none",
            }}
          >
            Functional & class components, JSX, props, state, hooks (useState, useEffect, useRef, useContext)
          </span>
        </p>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          Routing:
          <span
            style={{
              fontSize: "1rem",
              fontStyle: "normal",
              marginLeft: ".3rem",
              fontFamily: "none",
            }}
          >
            React Router for SPA navigation
          </span>
        </p>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          State Management:
          <span
            style={{
              fontSize: "1rem",
              fontStyle: "normal",
              marginLeft: ".3rem",
              fontFamily: "none",
            }}
          >
            Context API, Redux, Redux Toolkit
          </span>
        </p>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          API Integration:
          <span
            style={{
              fontSize: "1rem",
              fontStyle: "normal",
              marginLeft: ".3rem",
              fontFamily: "none",
            }}
          >
            REST & GraphQL APIs using Fetch and Axios
          </span>
        </p>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          Styling:
          <span
            style={{
              fontSize: "1rem",
              fontStyle: "normal",
              marginLeft: ".3rem",
              fontFamily: "none",
            }}
          >
            CSS, SCSS, CSS Modules, Styled-Components, responsive design
          </span>
        </p>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          Performance Optimization:
          <span
            style={{
              fontSize: "1rem",
              fontStyle: "normal",
              marginLeft: ".3rem",
              fontFamily: "none",
            }}
          >
            React.memo, useMemo, useCallback, lazy loading
          </span>
        </p>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          Testing:
          <span
            style={{
              fontSize: "1rem",
              fontStyle: "normal",
              marginLeft: ".3rem",
              fontFamily: "none",
            }}
          >
            Jest, React Testing Library, Cypress
          </span>
        </p>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          Tooling:
          <span
            style={{
              fontSize: "1rem",
              fontStyle: "normal",
              marginLeft: ".3rem",
              fontFamily: "none",
            }}
          >
            npm/yarn, Webpack/Vite, Babel, ESLint, Prettier
          </span>
        </p>

        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            marginTop: "1rem",
          }}
        >
          Accessibility & UX:
          <span
            style={{
              fontSize: "1rem",
              fontStyle: "normal",
              marginLeft: ".3rem",
              fontFamily: "none",
            }}
          >
            Semantic HTML, ARIA roles, cross-browser compatibility
          </span>
        </p>

        <section className="reviews" style={{ marginTop: "2rem" }}>
          <h1>Leave a rate!</h1>
          <label>
            Rating:
            <select
              value={rating}
              onChange={(e) => setRating(parseInt(e.target.value))}
            >
              <option value={0}>Select</option>
              <option value={1}>1 ⭐</option>
              <option value={2}>2 ⭐⭐</option>
              <option value={3}>3 ⭐⭐⭐</option>
              <option value={4}>4 ⭐⭐⭐⭐</option>
              <option value={5}>5 ⭐⭐⭐⭐⭐</option>
            </select>
          </label>
          <p>Your Rating: {rating > 0 ? `${rating} ⭐` : "No rating yet"}</p>
        </section>
      </div>

      {/* RIGHT COLUMN */}
      <div className="right-column" style={{ width: "50%", marginTop: "20%",  }}>
        <div
          className="experience-container"
          style={{
            fontStyle: "oblique",
          }}
        >
          Professional Summary
        </div>
        <p
          style={{
            fontStyle: "oblique",
            fontFamily: "'Georgia', sans-serif",
            fontSize: "1rem",
            marginTop: "1rem",
            lineHeight: "1.6",
          }}
        >
          Motivated and detail-oriented <strong>Junior React Developer</strong>{" "}
          with a <strong>B.S. in Computer Information Systems</strong> from
          Bethune-Cookman University. Passionate about building intuitive,
          responsive web applications using modern JavaScript frameworks. Skilled
          in frontend development with React, state management, and API
          integration. Demonstrates a strong understanding of UI/UX principles,
          accessibility, and performance optimization. Eager to contribute to
          innovative teams and grow through continuous learning and collaboration.
        </p>

        <div
          className="experience-container"
          style={{
            marginTop: "2rem",
            fontStyle: "oblique",
          }}
        >
          Technical Tools
        </div>
        <ul
          style={{
            marginTop: "1rem",
            listStyleType: "square",
            fontFamily: "'Georgia', sans-serif",
            fontStyle: "oblique",
            lineHeight: "1.8",
          }}
        >
          <li>React.js, Node.js, Express.js</li>
          <li>Firebase, MongoDB, PostgreSQL</li>
          <li>Git, GitHub, GitLab</li>
          <li>Vite, Webpack, Babel</li>
          <li>Figma, Adobe XD, Canva (UI Mockups)</li>
          <li>Chrome DevTools, Postman</li>
          <li>VS Code, npm/yarn</li>
        </ul>
      </div>
    </div>
  );
}
