
const taskGrid = document.querySelector("#task-grid");
const taskCount = document.querySelector("#task-count");
const emptyMessage = document.querySelector("#empty-message");

function getTasks() {
  return JSON.parse(
    localStorage.getItem("littleListTasks") || "[]"
  );
}

function saveTasks(tasks) {
  localStorage.setItem(
    "littleListTasks",
    JSON.stringify(tasks)
  );
}

function renderTasks() {
  const tasks = getTasks();

  taskGrid.innerHTML = "";

  taskCount.textContent =
    `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

  emptyMessage.hidden = tasks.length > 0;

  tasks.forEach((task) => {
    const card = document.createElement("article");
    card.className = "task-card";

    if (task.completed) {
      card.classList.add("completed");
    }

    const heading = document.createElement("h3");
    heading.textContent = task.name;

    const status = document.createElement("span");
    status.className = "task-status";
    status.textContent = task.completed ? "Completed" : "New";

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.className = "complete-button";
    completeButton.textContent =
      task.completed ? "Undo" : "Complete";

    completeButton.addEventListener("click", () => {
      const updatedTasks = getTasks().map((item) =>
        item.id === task.id
          ? { ...item, completed: !item.completed }
          : item
      );

      saveTasks(updatedTasks);
      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute(
      "aria-label",
      `Delete task: ${task.name}`
    );

    deleteButton.addEventListener("click", () => {
      const updatedTasks = getTasks().filter(
        (item) => item.id !== task.id
      );

      saveTasks(updatedTasks);
      renderTasks();
    });

    actions.append(completeButton, deleteButton);

    const cardHeader = document.createElement("div");
    cardHeader.className = "task-card-header";
    cardHeader.append(heading, status);

    card.append(cardHeader, actions);
    taskGrid.appendChild(card);
  });
}

renderTasks();
