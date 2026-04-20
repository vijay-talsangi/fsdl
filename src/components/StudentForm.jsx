import { useState } from "react";

const initialValues = {
  name: "",
  email: "",
  course: "",
};

function StudentForm({ onSave, onCancel, isSubmitting }) {
  const [formValues, setFormValues] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedValues = {
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      course: formValues.course.trim(),
    };

    if (!trimmedValues.name || !trimmedValues.email || !trimmedValues.course) {
      return;
    }

    onSave(trimmedValues);
    setFormValues(initialValues);
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>Add Student</h2>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        type="text"
        value={formValues.name}
        onChange={handleChange}
        disabled={isSubmitting}
        placeholder="Enter student name"
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        value={formValues.email}
        onChange={handleChange}
        disabled={isSubmitting}
        placeholder="Enter email"
      />

      <label htmlFor="course">Department</label>
      <input
        id="course"
        name="course"
        type="text"
        value={formValues.course}
        onChange={handleChange}
        disabled={isSubmitting}
        placeholder="Enter department"
      />

      <div className="form-actions">
        <button className="btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Submit"}
        </button>
        <button
          className="btn-secondary"
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default StudentForm;