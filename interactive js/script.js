// Get DOM elements
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Initialize tasks array
let tasks = [];

// Add event listener to add task button
addTaskBtn.addEventListener('click', addTask);

// Function to add task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        tasks.push({ text: taskText, completed: false });
        taskInput.value = '';
        renderTasks();
    }
}

// Function to render tasks
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const taskElement = document.createElement('li');
        taskElement.classList.add('task');
        if (task.completed) {
            taskElement.classList.add('completed');
        }
        taskElement.innerHTML = `
            <span>${task.text}</span>
            <button class="delete-btn" data-index="${index}">Delete</button>
            <button class="complete-btn" data-index="${index}">${task.completed ? 'Uncomplete' : 'Complete'}</button>
        `;
        taskList.appendChild(taskElement);
    });

    // Add event listeners to delete and complete buttons
    const deleteBtns = document.querySelectorAll('.delete-btn');
    deleteBtns.forEach(btn => {
        btn.addEventListener('click', deleteTask);
    });

    const completeBtns = document.querySelectorAll('.complete-btn');
    completeBtns.forEach(btn => {
        btn.addEventListener('click', toggleComplete);
    });
}

// Function to delete task
function deleteTask(e) {
    const index = e.target.dataset.index;
    tasks.splice(index, 1);
    renderTasks();
}

// Function to toggle task completion
function toggleComplete(e) {
    const index = e.target.dataset.index;
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}