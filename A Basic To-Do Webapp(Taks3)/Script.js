document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addButton = document.getElementById('addButton');
    const pendingList = document.getElementById('pendingList');
    const completedList = document.getElementById('completedList');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Renders all tasks to the respective lists
    const renderTasks = () => {
        pendingList.innerHTML = '';
        completedList.innerHTML = '';
        
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = task.completed ? 'completed-task' : '';
            
            const taskDetails = document.createElement('div');
            taskDetails.className = 'task-details';
            
            const taskText = document.createElement('span');
            taskText.className = 'task-text';
            taskText.textContent = task.text;
            taskDetails.appendChild(taskText);

            const timestamp = document.createElement('span');
            timestamp.className = 'timestamp';
            timestamp.textContent = `Added: ${task.timestamp}`;
            taskDetails.appendChild(timestamp);

            li.appendChild(taskDetails);

            const buttons = document.createElement('div');
            buttons.className = 'buttons';

            // Complete button
            if (!task.completed) {
                const completeBtn = document.createElement('button');
                completeBtn.className = 'icon-btn complete';
                completeBtn.textContent = '✅';
                completeBtn.addEventListener('click', () => toggleComplete(index));
                buttons.appendChild(completeBtn);
            } else {
                const uncompleteBtn = document.createElement('button');
                uncompleteBtn.className = 'icon-btn uncomplete';
                uncompleteBtn.textContent = '🔄';
                uncompleteBtn.addEventListener('click', () => toggleComplete(index));
                buttons.appendChild(uncompleteBtn);
            }

            // Edit button
            const editBtn = document.createElement('button');
            editBtn.className = 'icon-btn edit';
            editBtn.textContent = '✏️';
            editBtn.addEventListener('click', () => editTask(index));
            buttons.appendChild(editBtn);

            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'icon-btn delete';
            deleteBtn.textContent = '❌';
            deleteBtn.addEventListener('click', () => deleteTask(index));
            buttons.appendChild(deleteBtn);

            li.appendChild(buttons);

            if (task.completed) {
                completedList.appendChild(li);
            } else {
                pendingList.appendChild(li);
            }
        });
    };

    // Adds a new task
    const addTask = () => {
        const text = taskInput.value.trim();
        if (text === '') return;
        const now = new Date();
        const timestamp = now.toLocaleString();
        const newTask = {
            text: text,
            completed: false,
            timestamp: timestamp
        };
        tasks.push(newTask);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        taskInput.value = '';
        renderTasks();
    };

    // Toggles a task's completed status
    const toggleComplete = (index) => {
        tasks[index].completed = !tasks[index].completed;
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    };

    // Edits an existing task
    const editTask = (index) => {
        const newText = prompt("Edit your task:", tasks[index].text);
        if (newText !== null && newText.trim() !== '') {
            tasks[index].text = newText.trim();
            localStorage.setItem('tasks', JSON.stringify(tasks));
            renderTasks();
        }
    };

    // Deletes a task
    const deleteTask = (index) => {
        if (confirm("Are you sure you want to delete this task?")) {
            tasks.splice(index, 1);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            renderTasks();
        }
    };

    // Event Listeners
    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    renderTasks();
});
