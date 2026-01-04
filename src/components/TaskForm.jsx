import useForm from "../hooks/useForm";

export default function TaskForm({ initialData, onSubmit }) {
  const { values, errors, handleChange, handleSubmit } =
    useForm(initialData, onSubmit);

  return (
    <form className="form" onSubmit={handleSubmit}>
  <h2>{initialData.id ? "Edit Task" : "Create Task"}</h2>

  <input
    className="input"
    name="title"
    placeholder="Task Title"
    value={values.title}
    onChange={handleChange}
  />
  {errors.title && <p className="error">{errors.title}</p>}

  <select
    className="input"
    name="status"
    value={values.status}
    onChange={handleChange}
  >
    <option value="">Select Status</option>
    <option value="Pending">Pending</option>
    <option value="Completed">Completed</option>
  </select>
  {errors.status && <p className="error">{errors.status}</p>}

  <button className="btn primary">Save Task</button>
</form>

  );
}
