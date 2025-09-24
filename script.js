let tasks = [];
let taskId = 0;

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', function() {
    const taskText = taskInput.value.trim();
    if (taskText) {
        tasks.push({ id: taskId++, task: taskText, completed: false });
        taskInput.value = '';
        renderTasks();
    } else {
        alert("Kindly input a task.");
    }
});

//  pag render dynamcally
function renderTasks() {
    
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.dataset.id = task.id;
        li.style.display = 'flex';
        li.style.alignItems = 'center';
        li.style.justifyContent = 'space-between';
        li.style.padding = '8px';

        // checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.style.marginRight = '10px';
        checkbox.addEventListener('change', function() {
            toggleComplete(task.id);
        });

        // text
        const span = document.createElement('span');
        span.textContent = task.task;

        //may line pag tapos na
        span.style.textDecoration = task.completed ? 'line-through' : 'none';
        span.style.flex = '1';

        // delete btn
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.className = 'deleteBtn';
        delBtn.style.marginLeft = '10px';
        delBtn.addEventListener('click', function() {
            deleteTask(task.id);
        });
        //add element sa li
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

// add ng task
addBtn.addEventListener('click', function() {
    const taskText = taskInput.value.trim();
    if (taskText) {
        tasks.push({ id: taskId++, task: taskText, completed: false });
        taskInput.value = '';
        renderTasks();
    }
});

// delete ng task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// toggle  
function toggleComplete(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
}

// render
renderTasks();

//for random quote
const showQuote = document.getElementById("quoteText");

const getQuote = () => {
  fetch("https://api.kanye.rest")
    .then((response) => response.json())
    .then((data) => (showQuote.innerHTML = data.quote));
};ote();
