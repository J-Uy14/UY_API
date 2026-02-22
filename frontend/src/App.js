import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");

  const fetchStudents = () => {
    axios.get("http://localhost:5000/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log("Fetch Error:", err));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = () => {
    if (!name || !course || !year) return alert("Please fill in all fields");
    axios.post("http://localhost:5000/students", { name, course, year })
      .then(() => {
        fetchStudents();
        setName(""); setCourse(""); setYear(""); // Clear inputs
      });
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      axios.delete(`http://localhost:5000/students/${id}`).then(() => fetchStudents());
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1>🎓 Student Management System</h1>
      </header>

      <div className="container">
        <section className="form-section">
          <h3>Add New Student</h3>
          <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="text" placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} />
          <input type="number" placeholder="Year Level" value={year} onChange={(e) => setYear(e.target.value)} />
          <button className="add-btn" onClick={addStudent}>Submit Record</button>
        </section>

        <section className="list-section">
          <h3>Student Directory</h3>
          <div className="grid">
            {students.map((val) => (
              <div key={val.id} className="card">
                <div className="card-info">
                  <h4>{val.name}</h4>
                  <p>{val.course} • Year {val.year}</p>
                </div>
                <button className="del-btn" onClick={() => deleteStudent(val.id)}>Delete</button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;