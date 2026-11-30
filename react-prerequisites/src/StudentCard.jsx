import React from 'react';

export default function StudentCard({ name, age, course }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');

  return (
    <article className="student-card">
      <div className="avatar" aria-hidden="true">{initials}</div>
      <div className="student-details">
        <h3>{name}</h3>
        <p>Age: {age}<span className="separator">|</span>Course: {course}</p>
      </div>
      <span className={`course-pill ${course.toLowerCase()}`}>{course}</span>
    </article>
  );
}
