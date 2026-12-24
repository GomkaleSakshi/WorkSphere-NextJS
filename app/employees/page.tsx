import Link from "next/link";

type Employee = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

async function getEmployees(): Promise<Employee[]> {
  const response = await fetch(
"https://jsonplaceholder.typicode.com/users",
    { next: { revalidate: 60 } }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}

export default async function EmployeesPage() {
const employees = await getEmployees();

  return (
    <div>
      <h1>Employees</h1>
      <p>Manage all company employees.</p>

      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <div className="employee-list">
          {employees.map((employee) => (
            <div className="employee-card" key={employee.id}>
              <h3>{employee.name}</h3>
              <p>Email: {employee.email}</p>
              <p>Phone: {employee.phone}</p>
              <Link href={`/employees/${employee.id}`}>
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}