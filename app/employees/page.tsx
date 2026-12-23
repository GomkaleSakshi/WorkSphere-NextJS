const employees = [
  { id: 1, name: "Rahul Sharma", department: "IT", status: "Active" },
  { id: 2, name: "Priya Patil", department: "HR", status: "Active" },
  { id: 3, name: "Amit Deshmukh", department: "Finance", status: "Inactive" },
];

export default function EmployeesPage() {
  return (
    <div>
      <h1>Employees</h1>
      <p>Manage all company employees.</p>

      <div className="employee-list">
        {employees.map((employee) => (
          <div className="employee-card" key={employee.id}>
            <h3>{employee.name}</h3>
            <p>Department: {employee.department}</p>
            <p>Status: {employee.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}