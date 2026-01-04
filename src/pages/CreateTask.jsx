import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { getTasks, saveTasks } from "../utils/storage";

export default function CreateTask() {
  const navigate = useNavigate();

  const createTask = (taskData) => {
    const tasks = getTasks();
    const newTask = { ...taskData, id: Date.now() };
    const updatedTasks = [...tasks, newTask];
    saveTasks(updatedTasks);
    navigate("/");
  };

  return <TaskForm initialData={{}} onSubmit={createTask} />;
}