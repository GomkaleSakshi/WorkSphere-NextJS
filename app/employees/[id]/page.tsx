import { Suspense } from "react";

const employees = [
  { id: 1, name: "Rahul Sharma", department: "IT" },
  { id: 2, name: "Priya Patil", department: "HR" },
  { id: 3, name: "Amit Deshmukh", department: "Finance" },
];

async function EmployeeDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const employee = employees.find(
    (item) => item.id === Number(id)
  );

  if (!employee) {
    return <h1>Employee Not Found</h1>;
  }

  return (
    <div>
      <h1>Employee Details</h1>
      <h2>{employee.name}</h2>
      <p>ID: {employee.id}</p>
      <p>Department: {employee.department}</p>
    </div>
  );
}

export default function EmployeeDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading employee details...</p>}>
      <EmployeeDetailsContent params={params} />
    </Suspense>
  );
}