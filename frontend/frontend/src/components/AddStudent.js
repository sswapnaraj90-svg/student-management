import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddStudent({ editStudent, onSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [id, setId] = useState(null); // store id for update

  // Prefill form if editing
  useEffect(() => {
    if (editStudent) {
      setId(editStudent.id);
      setName(editStudent.name);
      setEmail(editStudent.email);
      setCourse(editStudent.course);
    }
  }, [editStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        // Update student
        await axios.put(`http://localhost:8080/students/${id}`, { name, email, course });
        alert('Student updated successfully!');
      } else {
        // Add new student
        await axios.post('http://localhost:8080/students', { name, email, course });
        alert('Student added successfully!');
      }
      setId(null);
      setName('');
      setEmail('');
      setCourse('');
      if (onSuccess) onSuccess(); // refresh list
    } catch (error) {
      console.error(error);
      alert('Error saving student');
    }
  };

  return (
    <div>
      <h2>{id ? 'Update Student' : 'Add Student'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="text" placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} required />
        <button type="submit">{id ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
}

export default AddStudent;