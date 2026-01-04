import { Link } from "react-router-dom";

export default function TaskTable({ tasks, onDelete }) {
  return (
    <table className="table">
  <thead>
    <tr>
      <th>Title</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {tasks.map((task) => (
      <tr key={task.id}>
        <td>{task.title}</td>
        <td>
          <span className={`status ${task.status.toLowerCase()}`}>
            {task.status}
          </span>
        </td>
        <td>
          <Link className="btn small" to={`/edit/${task.id}`}>Edit</Link>
          <button className="btn danger small" onClick={() => onDelete(task.id)}>
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

  );
}
