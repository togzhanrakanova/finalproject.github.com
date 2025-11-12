document.addEventListener("DOMContentLoaded", function () {
  const addTaskBtn = document.getElementById("addTask");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");
  document.querySelector(".planner-bg").classList.add("fade-in");

  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") addTask();
  });

  function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center";
    const span = document.createElement("span");
    span.textContent = taskText;
    span.addEventListener("click", () => {
      span.classList.toggle("completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "X";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => li.remove());

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = "";
  }
});
