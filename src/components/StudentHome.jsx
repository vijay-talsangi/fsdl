import { useEffect, useState } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";

function StudentHome() {
  const [showForm, setShowForm] = useState(false);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/students");
        if (!response.ok) {
          throw new Error("Unable to load students.");
        }

        const data = await response.json();
        setStudents(data);
      } catch (fetchError) {
        setError(fetchError.message || "Unable to load students.");
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleSave = async (student) => {
    try {
      setIsSubmitting(true);
      setError("");

      const response = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.message || "Unable to save student.");
      }

      const createdStudent = await response.json();
      setStudents((previousStudents) => [createdStudent, ...previousStudents]);
      setShowForm(false);
    } catch (saveError) {
      setError(saveError.message || "Unable to save student.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="student-home">
        <h1>Student Home</h1>

        <button
          className="btn-primary"
          type="button"
          disabled={loading || isSubmitting}
          onClick={() => setShowForm((previous) => !previous)}
        >
          {showForm ? "Close Form" : "Add Student"}
        </button>

        {error && <p className="error-text">{error}</p>}

        {showForm && (
          <StudentForm
            onSave={handleSave}
            onCancel={() => setShowForm(false)}
            isSubmitting={isSubmitting}
          />
        )}

        {loading ? <p>Loading students...</p> : <StudentList students={students} />}
      </section>
    </main>
  );
}

export default StudentHome;