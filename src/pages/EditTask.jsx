import { useParams, useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { getTasks, saveTasks } from "../utils/storage";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tasks = getTasks();
  const task = tasks.find((t) => t.id == id);

  const updateTask = (updated) => {
    const newTasks = tasks.map((t) =>
      t.id == id ? { ...updated, id } : t
    );
    saveTasks(newTasks);
    navigate("/");
  };

  return <TaskForm initialData={task} onSubmit={updateTask} />;
}
