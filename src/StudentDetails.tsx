import React, { useState } from "react";

interface Student {
  name: string;
  age: string;
  email: string;
  course: string;
}

const StudentDetails = () => {
  const [student, setStudent] = useState<Student>({
    name: "",
    age: "",
    email: "",
    course: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setStudent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    console.log(student);
    alert("Student Details Uploaded Successfully");

    setStudent({
      name: "",
      age: "",
      email: "",
      course: "",
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2>Student Details Form</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={student.name}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={student.age}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={student.email}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={student.course}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Upload Details
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  },
  formBox: {
    width: "350px",
    padding: "20px",
    boxShadow: "0 0 10px gray",
    borderRadius: "10px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
  },
  button: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default StudentDetails;