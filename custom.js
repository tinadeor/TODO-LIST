function updateDateTime() {
  const now = new Date();
  document.getElementById('dateTime').textContent = now.toLocaleString();
}
setInterval(updateDateTime, 1000);
updateDateTime();
//

const darkBtn = document.querySelector('.dark');
const aquaBtn = document.querySelector('.aqua');
const blueBtn = document.querySelector('.blue');

darkBtn.addEventListener('click', () => {
  document.body.style.backgroundColor = '#01161e';
  document.body.style.color = 'white';
document.body.style.transition = 'background-color 0.5s, color 0.5s';
    document.body.style.border = '2px solid #01161e';
});

aquaBtn.addEventListener('click', () => {
  document.body.style.backgroundColor = '#89e1e4ff';
  document.body.style.color = 'gray';
  document.body.style.transition = 'background-color 0.5s, color 0.5s';
  document.body.style.border = '2px solid #89e1e4ff';
});


blueBtn.addEventListener('click', () => {
  document.body.style.backgroundColor = '#007bff';
  document.body.style.color = 'white';
  document.body.style.transition = 'background-color 0.5s, color 0.5s';
    document.body.style.border = '2px solid #007bff';
});

//

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create task container
  const taskItem = document.createElement("div");
  taskItem.className = "task-item d-flex justify-content-between align-items-center mt-2";

  // Task text
  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;

  // Buttons container
  const buttonGroup = document.createElement("div");

  // Complete Button
  const completeBtn = document.createElement("button");
  completeBtn.className = "btn btn-success btn-sm rounded-circle me-2";
  completeBtn.textContent = "✔";
  completeBtn.onclick = () => {
    taskSpan.style.textDecoration = "line-through";
    taskSpan.style.color = "gray";
  };

  // Delete Button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger btn-sm rounded-circle";
  deleteBtn.textContent = "🗑";
  deleteBtn.onclick = () => taskItem.remove();

  buttonGroup.appendChild(completeBtn);
  buttonGroup.appendChild(deleteBtn);

  taskItem.appendChild(taskSpan);
  taskItem.appendChild(buttonGroup);

  // Add task under existing tasks
  document.body.appendChild(taskItem);

  // Clear input
  taskInput.value = "";
}