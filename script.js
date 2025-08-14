const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const taskText = document.getElementById("task-input").value;
  const taskTime = document.getElementById("task-time").value;

  const li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText} ${taskTime ? `⏰ ${taskTime}` : ""}</span>
    <div>
      <button onclick="toggleComplete(this)">✔️</button>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="deleteTask(this)">🗑️</button>
    </div>
  `;

  taskList.appendChild(li);
  form.reset();
});

function toggleComplete(button) {
  const li = button.closest("li");
  li.classList.toggle("completed");
}

function editTask(button) {
  const li = button.closest("li");
  const span = li.querySelector("span");
  const currentText = span.textContent.split("⏰")[0].trim();
  const newText = prompt("Edit task:", currentText);
  if (newText) {
    span.textContent = newText;
  }
}

function deleteTask(button) {
  const li = button.closest("li");
  li.remove();
}
