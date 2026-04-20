import { useState } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";

function StudentHome() {
  const [showForm, setShowForm] = useState(false);
  const [students, setStudents] = useState([]);

  const handleSave = (student) => {
    setStudents((previousStudents) => [
      {
        id: crypto.randomUUID(),
        ...student,
      },
      ...previousStudents,
    ]);
    setShowForm(false);
  };

  return (
    <main className="page-shell">
      <section className="student-home">
        <h1>Student Home</h1>

        <button
          className="btn-primary"
          type="button"
          onClick={() => setShowForm((previous) => !previous)}
        >
          {showForm ? "Close Form" : "Add Student"}
        </button>

        {showForm && (
          <StudentForm onSave={handleSave} onCancel={() => setShowForm(false)} />
        )}

        <StudentList students={students} />
      </section>
    </main>
  );
}

export default StudentHome;