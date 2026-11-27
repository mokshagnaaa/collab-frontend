// Find the page elements that the to-do list needs.
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const emptyMessage = document.querySelector("#empty-message");

// Update the task count and empty-list message after every change.
function updateListStatus() {
  const totalTasks = taskList.children.length;
  taskCount.textContent = `${totalTasks} ${totalTasks === 1 ? "task" : "tasks"}`;
  emptyMessage.hidden = totalTasks > 0;
}

// Make a task row with safe text and a button to delete it.
function createTask(taskName) {
  const taskItem = document.createElement("li");
  taskItem.className = "task-item";

  const taskText = document.createElement("span");
  taskText.className = "task-text";
  taskText.textContent = taskName;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.textContent = "×";
  deleteButton.setAttribute("aria-label", `Delete task: ${taskName}`);

  // Remove this task when its delete button is pressed.
  deleteButton.addEventListener("click", () => {
    taskItem.remove();
    updateListStatus();
  });

  taskItem.append(taskText, deleteButton);
  return taskItem;
}

// Add a task when the form is submitted.
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskName = taskInput.value.trim();
  if (!taskName) {
    taskInput.focus();
    return;
  }

  taskList.append(createTask(taskName));
  taskForm.reset();
  taskInput.focus();
  updateListStatus();
});

// Show the correct starting message when the page loads.
updateListStatus();
