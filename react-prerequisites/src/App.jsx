import React, { useState } from 'react';
import StudentCard from './StudentCard.jsx';

const startingStudents = [
  { id: 1, name: 'Rahul', age: 22, course: 'Java' },
  { id: 2, name: 'Priya', age: 21, course: 'React' },
];

const initialForm = { name: '', age: '', course: 'Java' };

export default function App() {
  const [students, setStudents] = useState(startingStudents);
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const student = {
      id: Date.now(),
      name: form.name.trim(),
      age: Number(form.age),
      course: form.course,
    };

    if (!student.name || !student.age || student.age < 1) return;

    setStudents((currentStudents) => [...currentStudents, student]);
    setForm(initialForm);
  };

  return (
    <main className="app">
      <header className="header">
        <div className="logo">S</div>
        <div>
          <p className="overline">STUDENT PORTAL</p>
          <h1>Student Management System</h1>
          <p className="intro">Add students and keep your class details organized.</p>
        </div>
      </header>

      <div className="layout">
        <section className="panel form-panel">
          <div className="section-title">
            <div>
              <p className="overline">GET STARTED</p>
              <h2>Add New Student</h2>
            </div>
            <span className="plus-icon">＋</span>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="student-name">Student Name</label>
            <input
              id="student-name"
              name="name"
              type="text"
              placeholder="Enter student name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="student-age">Age</label>
            <input
              id="student-age"
              name="age"
              type="number"
              placeholder="Enter age"
              min="1"
              max="120"
              value={form.age}
              onChange={handleChange}
              required
            />

            <label htmlFor="student-course">Course</label>
            <select
              id="student-course"
              name="course"
              value={form.course}
              onChange={handleChange}
            >
              <option value="Java">Java</option>
              <option value="React">React</option>
              <option value="Python">Python</option>
            </select>

            <button type="submit" className="add-button">＋ Add Student</button>
          </form>
          <p className="hint">All fields are required. Your student will appear in the list instantly.</p>
        </section>

        <section className="panel list-panel">
          <div className="section-title">
            <div>
              <p className="overline">YOUR CLASS</p>
              <h2>Student List <span className="count">{students.length}</span></h2>
            </div>
          </div>

          {students.length ? (
            <div className="student-list">
              {students.map((student) => (
                <StudentCard
                  key={student.id}
                  name={student.name}
                  age={student.age}
                  course={student.course}
                />
              ))}
            </div>
          ) : (
            <div className="empty">
              <div className="empty-icon">🎓</div>
              <h3>No students yet</h3>
              <p>Add your first student using the form.</p>
            </div>
          )}
          <p className="hint">Try adding a student to see how the list updates dynamically.</p>
        </section>
      </div>

      <footer>Built with React · Components · Props · useState</footer>
    </main>
  );
}
