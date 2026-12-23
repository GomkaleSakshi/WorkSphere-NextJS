import TaskCounter from "./components/TaskCounter";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to WorkSphere Employee Management System.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Employees</h3>
          <h2>25</h2>
        </div>

        <div className="dashboard-card">
          <h3>Active Tasks</h3>
          <h2>12</h2>
        </div>
      
        <TaskCounter />
      </div>   
</div>
  );
}