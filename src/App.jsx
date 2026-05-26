import { useState } from "react";
import "./App.css";

function App() {

  // STATE

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const [students, setStudents] = useState([]);

  const [error, setError] = useState("");

  // ADD STUDENT

  const addStudent = (e) => {

    e.preventDefault();

    // REGEX VALIDATION

    const nameRegex = /^[A-Za-z ]{3,}$/;
    const courseRegex = /^[A-Za-z ]{2,}$/;

    if (!nameRegex.test(name)) {
      setError("Enter valid name");
      return;
    }

    if (age < 1 || age > 100) {
      setError("Enter valid age");
      return;
    }

    if (!courseRegex.test(course)) {
      setError("Enter valid course");
      return;
    }

    setError("");

    // NEW STUDENT OBJECT

    const newStudent = {
      id: Date.now(),
      name,
      age,
      course
    };

    // ADD TO ARRAY

    setStudents([...students, newStudent]);

    // CLEAR INPUTS

    setName("");
    setAge("");
    setCourse("");
  };

  // DELETE STUDENT

  const deleteStudent = (id) => {

    const updatedStudents =
      students.filter((student) => student.id !== id);

    setStudents(updatedStudents);
  };

  return (

    <div className="app">

      <div className="container">

        <h1 className="title">
          Student Management System
        </h1>

        {/* ERROR MESSAGE */}

        {
          error && (
            <p className="error">
              {error}
            </p>
          )
        }

        {/* FORM */}

        <form
          className="student-form"
          onSubmit={addStudent}
        >

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Enter Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />

          <button type="submit">
            Add Student
          </button>

        </form>

        {/* STUDENT TABLE */}

        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Course</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {
                students.length === 0 ? (

                  <tr>

                    <td
                      colSpan="4"
                      className="empty"
                    >
                      No Students Added
                    </td>

                  </tr>

                ) : (

                  students.map((student) => (

                    <tr key={student.id}>

                      <td>{student.name}</td>

                      <td>{student.age}</td>

                      <td>{student.course}</td>

                      <td>

                        <button
                          className="delete-btn"
                          onClick={() => deleteStudent(student.id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                )
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default App;