import StudentRow from './StudentRow'

// StudentTable Component — displays all students in a table
function StudentTable({ students, onUpdateScore, onDeleteStudent }) {
  return (
    <div className="table-section">
      <h2>📋 Student List ({students.length} students)</h2>

      {students.length === 0 ? (
        // Empty state when no students
        <div className="empty-state">
          <div>📭</div>
          <p>No students yet. Add one using the form below!</p>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Score (/100)</th>
              <th>Status</th>
              <th>Update</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {/* Map over students array — each gets a StudentRow */}
            {students.map((student, index) => (
              <StudentRow
                key={student.id}
                student={student}
                index={index}
                onUpdateScore={onUpdateScore}
                onDeleteStudent={onDeleteStudent}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default StudentTable
