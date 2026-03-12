const employees = [
  { name: 'Emma Davis', title: 'HR Manager', department: 'HR', salary: '$8,000' },
  { name: 'Noah Clark', title: 'Engineer', department: 'IT', salary: '$6,400' }
];

export default function EmployeesPage() {
  return (
    <section>
      <h1>Employee Management</h1>
      <div className="card">
        <table className="table">
          <thead><tr><th>Name</th><th>Job Title</th><th>Department</th><th>Salary</th></tr></thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.name}><td>{employee.name}</td><td>{employee.title}</td><td>{employee.department}</td><td>{employee.salary}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
