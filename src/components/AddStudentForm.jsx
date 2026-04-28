import { useState } from 'react'

// AddStudentForm Component — form to add a new student
function AddStudentForm({ onAddStudent }) {
  // Controlled form state
  const [name, setName] = useState('')
  const [score, setScore] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validation
    if (!name.trim()) {
      setError('Please enter a student name.')
      return
    }
    const parsedScore = parseInt(score)
    if (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100) {
      setError('Please enter a valid score between 0 and 100.')
      return
    }

    // Call parent handler to add student
    onAddStudent(name.trim(), parsedScore)

    // Show success message
    setSuccess(`"${name.trim()}" added successfully!`)

    // Clear form after submission
    setName('')
    setScore('')

    // Hide success message after 3 seconds
    setTimeout(() => setSuccess(''), 3000)
  }

  return (
    <div className="form-section">
      <h2>➕ Add New Student</h2>
      <div className="form-body">

        {/* Error message — conditional rendering */}
        {error && <div className="error-msg">⚠️ {error}</div>}

        {/* Success message — conditional rendering */}
        {success && <div className="success-flash">✅ {success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            {/* Name input */}
            <div className="form-group">
              <label htmlFor="student-name">Student Name</label>
              <input
                id="student-name"
                type="text"
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Score input */}
            <div className="form-group">
              <label htmlFor="student-score">Score (0 - 100)</label>
              <input
                id="student-score"
                type="number"
                placeholder="e.g. 75"
                min="0"
                max="100"
                value={score}
                onChange={(e) => setScore(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn-add">
            + Add Student
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddStudentForm
