
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskName = taskInput.value.trim();

  if (!taskName) {
    taskInput.focus();
    return;
  }

  // Get existing tasks from localStorage.
  const tasks = JSON.parse(
    localStorage.getItem("littleListTasks") || "[]"
  );

  // Create a new task.
  const newTask = {
    id: Date.now(),
    name: taskName,
    completed: false
  };

  tasks.push(newTask);

  // Save tasks.
  localStorage.setItem(
    "littleListTasks",
    JSON.stringify(tasks)
  );

  // Open the task cards page.
  window.location.href = "tasks.html";
});
