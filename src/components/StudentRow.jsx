import { useState } from 'react'

// StudentRow Component — reusable row for each student
function StudentRow({ student, index, onUpdateScore, onDeleteStudent }) {
  // Local state to hold the edited score value
  const [editScore, setEditScore] = useState(student.score)

  const isPassing = student.score >= 40

  const handleUpdate = () => {
    const parsed = parseInt(editScore)
    // Validate: must be a number between 0 and 100
    if (isNaN(parsed) || parsed < 0 || parsed > 100) {
      alert('Please enter a valid score between 0 and 100')
      setEditScore(student.score)
      return
    }
    onUpdateScore(student.id, parsed)
  }

  // Allow pressing Enter to update score
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleUpdate()
  }

  return (
    <tr>
      {/* Serial number */}
      <td>
        <span className="student-num">{index + 1}</span>
      </td>

      {/* Student name */}
      <td><strong>{student.name}</strong></td>

      {/* Score — editable input */}
      <td>
        <input
          className="score-input"
          type="number"
          min="0"
          max="100"
          value={editScore}
          onChange={(e) => setEditScore(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </td>

      {/* Pass / Fail badge — conditional rendering */}
      <td>
        <span className={`badge ${isPassing ? 'badge-pass' : 'badge-fail'}`}>
          {isPassing ? '✓ Pass' : '✗ Fail'}
        </span>
      </td>

      {/* Update button */}
      <td>
        <button className="btn-update" onClick={handleUpdate}>
          Update
        </button>
      </td>

      {/* Delete button */}
      <td>
        <button
          className="btn-delete"
          onClick={() => onDeleteStudent(student.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  )
}

export default StudentRow
