import { useState } from "react";
export default function TaskList({tasks,setTasks}){

  const [newTask, setNewTask] = useState("");
  const [dueDate , setDueDate]= useState("");
  const [editTaskId,setEditTaskId]=useState(null)
  const [filter,setFilter]=useState("All");
  const [searchTerm,setSearchTerm]=useState("")

  const filteredTasks= tasks.filter((task)=>{
    const matchesSearch = task.title
    .toLowerCase()
    .includes(searchTerm.trim().toLowerCase());
    const matchesFilter=
    filter === "All" ||
    (filter === "Active" && ! task.completed)||
    (filter === "Completed" && task.completed);
    return matchesSearch && matchesFilter
    
    
  });

  function handleSubmit(e) {
    e.preventDefault();

    const title = newTask.trim();

    if (!title) return;

    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: Date.now(),
        title,
        completed: false,
        dueDate:dueDate,
      },
    ]);

    setNewTask("");
    setDueDate("");
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask (taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  }
  
  function startEditing(task) {
  setEditTaskId(task.id);
  setNewTask(task.title);
  setDueDate(task.dueDate || "");
}

function saveEdit(e) {
  e.preventDefault();

  const title = newTask.trim();

  if (!title) return;

  setTasks((currentTasks) =>
    currentTasks.map((task) =>
      task.id === editTaskId
        ? {
            ...task,
            title: title,
            dueDate: dueDate,
          }
        : task
    )
  );

  setEditTaskId(null);
  setNewTask("");
  setDueDate("");
}
  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="mb-5 text-xl font-bold text-slate-900">
        My Tasks
      </h2>
     
      <div className="mb-5 flex gap-2">
  {["All", "Active", "Completed"].map((item) => (
    <button
      key={item}
      type="button"
      onClick={() => setFilter(item)}
      className={`rounded-lg px-4 py-2 text-sm font-medium ${
        filter === item
          ? "bg-blue-600 text-white"
          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
      }`}
    >
      {item}
    </button>
  ))}
</div>
<div className="mb-5">
    <input
    type="text"
    value={searchTerm}
    onChange={(e)=> setSearchTerm (e.target.value)}
    placeholder="search tasks..."
    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"></input>
</div>

      <form onSubmit={editTaskId !==null? saveEdit:handleSubmit}  className="mb-6 flex flex-wrap gap-3">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a new task..."
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
        />
        <input 
        type="date"
        value={dueDate}
        onChange={(e)=> setDueDate(e.target.value)}
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"></input>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          {editTaskId !==null ?"save Changes":" Add Task"}
        </button>

      </form>

      <div className="space-y-3">
        {filteredTasks.length===0?(<p className="py-8 text-center text-slate-500">No tasks yet.</p>):
        (filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`flex flex-wrap items-center justify-between gap-3 rounded-xl  border-2 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
              task.completed
              ? "border-green-300 bg-green-50/70":"border-slate-200 bg-white hover:border-blue-200"
            } `}
          >
            <div className="min-w-0 flex-1">
              <span
                className={
                  task.completed
                    ? "text-slate-400 line-through"
                    : "text-slate-700"
                }
              >
                {task.title}
                {task.dueDate && (
                  <p className={`mt-1 text-sm ${!task.completed && new Date(task.dueDate)<
                     new Date(new Date().toDateString())
                    ?"font-medium text-red-500" : "text-slate-500"}`}>
                      Due:{task.dueDate} 
                      {!task.completed && new Date (task.dueDate)< new Date (new Date ().toDateString())&& "(Overdue)"}
                    </p>
                )}
              </span>


              <p className="mt-1 text-xs text-slate-500">
                {task.completed ? "Completed" : "In Progress"}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                className={`rounded-lg  text-sm duration-300 transition-all px-4 py-2 font-medium  hover:scale-105
                  ${task.completed ? "bg-slate-300 text-slate-700 hover:bg-slate-200" :"bg-green-600 text-white hover:bg-green-800"}`}
                  
              >
                {task.completed ? "Undo" : "Complete"}
              </button>

              <button
                type="button"
                onClick={() => deleteTask(task.id)}
                className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 duration-300 transition-all hover:bg-red-100 hover:scale-105"
              >
                Delete
              </button>
              <button
              type="button"
              onClick={()=>startEditing(task)}
              className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-100 hover:scale-105">
                Edit
              </button>
            </div>
          </div>
        ))
        )}
      </div>
    </section>
  );
}