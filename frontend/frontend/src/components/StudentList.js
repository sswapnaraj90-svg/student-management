import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddStudent from './AddStudent';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null); // student to edit

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:8080/students');
      setStudents(response.data);
    } catch (error) {
      console.error(error);
      alert('Error fetching students');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/students/${id}`);
      setStudents(students.filter(student => student.id !== id));
    } catch (error) {
      console.error(error);
      alert('Error deleting student');
    }
  };

  const handleEdit = (student) => {
    setEditStudent(student);
  };

  const handleSuccess = () => {
    setEditStudent(null);
    fetchStudents(); // refresh list after add/update
  };

  return (
    <div>
      <AddStudent editStudent={editStudent} onSuccess={handleSuccess} />
      <h2>Student List</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <button onClick={() => handleEdit(student)}>Update</button>
                <button onClick={() => handleDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;