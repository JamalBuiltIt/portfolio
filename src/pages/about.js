import React, { useState } from "react";
import "./css/about.css";

export default function About() {
  const [rating, setRating] = useState(0);

  return (
    <div className="about-page">
      <div class ="container">
        <h1 class ="resume-header">Jamal Parker</h1>
        <div class ="experience-container">Education</div>
        <ol class ="resume-experience">
          <li><strong></strong></li>
          <li></li>
          <li></li>
        </ol>
      </div>
      <section className="reviews">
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
  );
};
