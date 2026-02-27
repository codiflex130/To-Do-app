document.addEventListener("DOMContentLoaded", () => {
  const taskList = document.getElementById("taskList");
  const taskInput = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const dateEl = document.getElementById("date");

  let tasks = JSON.parse(localStorage.getItem("mobileTasks")) || [];

  function updateDate() {
    const today = new Date();
    dateEl.textContent = today.toDateString();
  }

  function save() {
    localStorage.setItem("mobileTasks", JSON.stringify(tasks));
  }

  function render() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
      const li = document.createElement("li");
      li.setAttribute("data-id", task.id);
      if (task.completed) li.classList.add("completed");

      const left = document.createElement("div");
      left.classList.add("task-left");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.addEventListener("change", () => {
        task.completed = !task.completed;
        save();
        render();
      });

      const span = document.createElement("span");
      span.textContent = task.text;

      left.appendChild(checkbox);
      left.appendChild(span);

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.classList.add("delete");
      delBtn.addEventListener("click", () => {
        li.style.animation = "fadeOut 0.4s forwards";
        setTimeout(() => {
          tasks = tasks.filter(t => t.id !== task.id);
          save();
          render();
        }, 400);
      });

      li.appendChild(left);
      li.appendChild(delBtn);
      taskList.appendChild(li);
    });

    // Initialize Sortable
    Sortable.create(taskList, {
      animation: 150,
      onEnd: function (evt) {
        const oldIndex = evt.oldIndex;
        const newIndex = evt.newIndex;
        tasks.splice(newIndex, 0, tasks.splice(oldIndex, 1)[0]);
        save();
        render();
      }
    });
  }
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").then(() => {
    console.log("Service Worker registered.");
  });
}
  function addTask() {
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({ id: Date.now(), text, completed: false });
    taskInput.value = "";
    save();
    render();
  }

  addBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
  });

  updateDate();
  render();
});