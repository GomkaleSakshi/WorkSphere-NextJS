import { Suspense } from "react";
import { notFound } from "next/navigation";

type Employee = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

async function EmployeeDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
    { next: { revalidate: 60 } }
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to fetch employee");
  }

  const employee: Employee = await response.json();

  return (
    <div>
      <h1>Employee Details</h1>
      <h2>{employee.name}</h2>
      <p>ID: {employee.id}</p>
      <p>Email: {employee.email}</p>
      <p>Phone: {employee.phone}</p>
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