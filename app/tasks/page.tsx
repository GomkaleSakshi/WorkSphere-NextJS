const tasks = [
  { id: 1, title: "Complete Dashboard", status: "Completed" },
  { id: 2, title: "Employee Management", status: "Pending" },
  { id: 3, title: "API Integration", status: "In Progress" },
];

export default function TasksPage() {
  return (
    <div>
      <h1>Tasks</h1>
      <p>Manage all project tasks.</p>

      {tasks.map((task) => (
        <div className="employee-card" key={task.id}>
          <h3>{task.title}</h3>
          <p>Status: {task.status}</p>
        </div>
      ))}
    </div>
  );
}
