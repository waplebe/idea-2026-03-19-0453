document.addEventListener('DOMContentLoaded', function() {
    const taskList = document.getElementById('task-list');
    const newTaskForm = document.getElementById('new-task-form');
    const completedTaskList = document.getElementById('completed-task-list');

    // Fetch tasks from the API
    fetch('/tasks')
        .then(response => response.json())
        .then(tasks => {
            taskList.innerHTML = '';
            tasks.forEach(task => {
                const listItem = document.createElement('li');
                listItem.textContent = `${task.title} - ${task.description} - Completed: ${task.completed ? 'Yes' : 'No'}`;
                taskList.appendChild(listItem);
            });
        })
        .catch(error => console.error('Error fetching tasks:', error));

    // Add new task
    newTaskForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        const completed = document.getElementById('completed').checked;

        if (!title) {
            alert('Title is required');
            return;
        }

        fetch('/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title: title, description: description, completed: completed })
        })
        .then(response => response.json())
        .then(task => {
            // Add the new task to the list
            const listItem = document.createElement('li');
            listItem.textContent = `${task.title} - ${task.description} - Completed: ${task.completed ? 'Yes' : 'No'}`;
            taskList.appendChild(listItem);

            // Clear the form
            document.getElementById('title').value = '';
            document.getElementById('description').value = '';
            document.getElementById('completed').checked = false;
        })
        .catch(error => console.error('Error creating task:', error));
    });

    // Fetch completed tasks
    fetch('/tasks/completed')
        .then(response => response.json())
        .then(completedTasks => {
            completedTaskList.innerHTML = '';
            completedTasks.forEach(task => {
                const listItem = document.createElement('li');
                listItem.textContent = `${task.title} - ${task.description} - Completed: Yes`;
                completedTaskList.appendChild(listItem);
            });
        })
        .catch(error => console.error('Error fetching completed tasks:', error));
});