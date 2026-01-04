import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import TaskTable from "../components/TaskTable";
import Pagination from "../components/Pagination";
import { getTasks, saveTasks } from "../utils/storage";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const tasksPerPage = 5;

  useEffect(() => {
    setTasks(getTasks());
  }, []);

  const deleteTask = (id) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    saveTasks(updated);
  };

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / tasksPerPage);
  const paginated = filtered.slice(
    (page - 1) * tasksPerPage,
    page * tasksPerPage
  );

  return (

      <div className="container">
  <h1 className="title">Task Manager</h1>

  <Link to="/create" className="btn primary">+ Create Task</Link>

  <input
    className="search"
    placeholder="Search tasks..."
    onChange={(e) => setSearch(e.target.value)}
  />

  <TaskTable tasks={paginated} onDelete={deleteTask} />

  <Pagination page={page} totalPages={totalPages} setPage={setPage} />
</div>

    
  );
}
