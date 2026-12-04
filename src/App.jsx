import { useMemo, useState } from "react";

const initialTasks = [
  { id: 1, title: "Review frontend pull request", owner: "Aarav", status: "In progress", priority: "High" },
  { id: 2, title: "Update deployment documentation", owner: "Maya", status: "Completed", priority: "Medium" },
  { id: 3, title: "Validate Nginx health endpoint", owner: "Rohan", status: "Pending", priority: "High" },
  { id: 4, title: "Add component unit tests", owner: "Anika", status: "In progress", priority: "Medium" }
];

function StatusBadge({ status }) {
  return <span className={`status status-${status.toLowerCase().replace(" ", "-")}`}>{status}</span>;
}

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("All");

  const visibleTasks = useMemo(
    () => filter === "All" ? tasks : tasks.filter((task) => task.status === filter),
    [filter, tasks]
  );

  const completedCount = tasks.filter((task) => task.status === "Completed").length;
  const inProgressCount = tasks.filter((task) => task.status === "In progress").length;

  function completeTask(id) {
    setTasks((current) =>
      current.map((task) => task.id === id ? { ...task, status: "Completed" } : task)
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">O</span><span>OpsBoard</span></div>
        <p className="nav-label">WORKSPACE</p>
        <a className="nav-link active" href="#overview"><span>▦</span> Overview</a>
        <a className="nav-link" href="#tasks"><span>✓</span> My tasks</a>
        <a className="nav-link" href="#reports"><span>▤</span> Reports</a>
        <div className="sidebar-bottom">
          <div className="avatar">VJ</div>
          <div><strong>Demo User</strong><small>Frontend Engineer</small></div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div><span className="eyebrow">WORKSPACE / OVERVIEW</span><h1>Team dashboard</h1></div>
          <div className="topbar-right"><span className="live-dot"></span><span>All systems operational</span><div className="avatar">VJ</div></div>
        </header>

        <section className="welcome">
          <div><p className="eyebrow">FRIDAY, DECEMBER 4</p><h2>Good work starts with a clear view.</h2><p>Track your team&apos;s progress and keep delivery moving.</p></div>
          <div className="welcome-art" aria-hidden="true">↗</div>
        </section>

        <section className="stats-grid" aria-label="Task summary">
          <article className="stat-card"><span className="stat-label">TOTAL TASKS</span><strong>{tasks.length}</strong><span className="stat-foot">Across this workspace</span></article>
          <article className="stat-card"><span className="stat-label">COMPLETED</span><strong>{completedCount}</strong><span className="stat-foot positive">Tasks delivered</span></article>
          <article className="stat-card"><span className="stat-label">IN PROGRESS</span><strong>{inProgressCount}</strong><span className="stat-foot">Currently being worked on</span></article>
          <article className="stat-card"><span className="stat-label">COMPLETION RATE</span><strong>{tasks.length ? Math.round(completedCount / tasks.length * 100) : 0}%</strong><span className="stat-foot">Based on current tasks</span></article>
        </section>

        <section className="task-panel" id="tasks">
          <div className="panel-heading"><div><p className="eyebrow">YOUR WORKSPACE</p><h2>Team tasks</h2></div><span className="task-count">{visibleTasks.length} tasks</span></div>
          <div className="filters" aria-label="Filter tasks">
            {["All", "Pending", "In progress", "Completed"].map((status) => (
              <button key={status} className={filter === status ? "filter-button selected" : "filter-button"} onClick={() => setFilter(status)}>{status}</button>
            ))}
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>TASK</th><th>ASSIGNEE</th><th>PRIORITY</th><th>STATUS</th><th>ACTION</th></tr></thead>
              <tbody>
                {visibleTasks.map((task) => (
                  <tr key={task.id}>
                    <td className="task-title">{task.title}</td><td>{task.owner}</td>
                    <td><span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span></td>
                    <td><StatusBadge status={task.status} /></td>
                    <td>{task.status !== "Completed" ? <button className="complete-button" onClick={() => completeTask(task.id)} aria-label={`Complete ${task.title}`}>Complete</button> : <span className="done-mark">✓ Done</span>}</td>
                  </tr>
                ))}
                {visibleTasks.length === 0 && <tr><td colSpan="5" className="empty-state">No tasks found for this filter.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        <footer>OpsBoard demo · React + Vite · Served by Nginx</footer>
      </main>
    </div>
  );
}
