function StudentList({ students }) {
  return (
    <section className="recent-students">
      <h2>Recent Students</h2>

      {students.length === 0 ? (
        <p>No students added yet</p>
      ) : (
        <ul>
          {students.map((student) => (
            <li key={student._id ?? student.id}>
              <span>{student.name}</span>
              <span>{student.email}</span>
              <span>{student.course}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default StudentList;