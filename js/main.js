let taskInput = document.getElementById('task');
let taskList = document.getElementById('task-list');
let addBtn = document.querySelector('.btn');

function addTask() {
  let taskValue = taskInput.value.trim();
  
  if (!taskValue) {
    alert('Please enter a task.');
    return;
  }

  let li = document.createElement('li');
  li.textContent = taskValue;

  let span = document.createElement('span');
  span.innerHTML = '&times;';
  li.appendChild(span);

  taskList.appendChild(li);

  taskInput.value = "";
  saveData();
}

addBtn.addEventListener('click', addTask);


taskList.addEventListener('click', function(e) {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('checked');
    saveData();
  } else if (e.target.tagName === 'SPAN') {
    e.target.parentElement.remove();
    saveData();
  }
});


function saveData() {
  localStorage.setItem("tasks", taskList.innerHTML);
}


function loadData() {
  taskList.innerHTML = localStorage.getItem("tasks") || "";
}

loadData();
