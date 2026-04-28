import { useState } from 'react'
import Header from './components/Header'
import StudentTable from './components/StudentTable'
import AddStudentForm from './components/AddStudentForm'

// Sample student data to start with
const initialStudents = [
  { id: 1, name: 'Rahul Sharma',   score: 78 },
  { id: 2, name: 'Priya Verma',    score: 35 },
  { id: 3, name: 'Amit Kumar',     score: 92 },
  { id: 4, name: 'Sneha Patel',    score: 40 },
  { id: 5, name: 'Rohan Mehta',    score: 22 },
  { id: 6, name: 'Anjali Singh',   score: 65 },
]

// App Component — Parent component, holds all student state
function App() {
  // All student data lives here in the parent (as per assignment)
  const [students, setStudents] = useState(initialStudents)

  // ── Add a new student ──
  const handleAddStudent = (name, score) => {
    const newStudent = {
      id: Date.now(), // unique id using timestamp
      name,
      score,
    }
    setStudents(prev => [...prev, newStudent])
  }

  // ── Update a student's score ──
  const handleUpdateScore = (id, newScore) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === id
          ? { ...student, score: newScore }
          : student
      )
    )
  }

  // ── Delete a student ──
  const handleDeleteStudent = (id) => {
    if (!window.confirm('Remove this student?')) return
    setStudents(prev => prev.filter(student => student.id !== id))
  }

  // ── Calculate stats for the stats bar ──
  const totalStudents = students.length
  const passCount     = students.filter(s => s.score >= 40).length
  const failCount     = students.filter(s => s.score < 40).length
  const avgScore      = totalStudents
    ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / totalStudents)
    : 0

  return (
    <div className="app-wrapper">

      {/* Header Component */}
      <Header />

      {/* Stats bar */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-number">{totalStudents}</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="stat-card pass-card">
          <div className="stat-number" style={{ color: '#276749' }}>{passCount}</div>
          <div className="stat-label">Passed</div>
        </div>
        <div className="stat-card fail-card">
          <div className="stat-number" style={{ color: '#c53030' }}>{failCount}</div>
          <div className="stat-label">Failed</div>
        </div>
        <div className="stat-card avg-card">
          <div className="stat-number" style={{ color: '#c05621' }}>{avgScore}</div>
          <div className="stat-label">Avg Score</div>
        </div>
      </div>

      {/* StudentTable Component — passes data + handlers as props */}
      <StudentTable
        students={students}
        onUpdateScore={handleUpdateScore}
        onDeleteStudent={handleDeleteStudent}
      />

      {/* AddStudentForm Component */}
      <AddStudentForm onAddStudent={handleAddStudent} />

    </div>
  )
}

export default App
