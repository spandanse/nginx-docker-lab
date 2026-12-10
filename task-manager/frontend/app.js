const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskList = document.getElementById("task-list");
const message = document.getElementById("message");

async function loadTasks() {
    try {
        const response = await fetch("/api/tasks");

        if (!response.ok) {
            throw new Error("Could not load tasks");
        }

        const tasks = await response.json();
        taskList.replaceChildren();

        tasks.forEach((task) => {
            const li = document.createElement("li");

            const title = document.createElement("span");
            title.className = "task-title";
            title.textContent = task.title;

            if (task.completed) {
                title.classList.add("completed");
            }

            const actions = document.createElement("div");
            actions.className = "actions";

            const completeButton = document.createElement("button");
            completeButton.className = "complete-btn";
            completeButton.textContent = task.completed ? "Undo" : "Complete";

            completeButton.addEventListener("click", () => {
                updateTask(task, !task.completed);
            });

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteTask(task.id);
            });

            actions.append(completeButton, deleteButton);
            li.append(title, actions);
            taskList.appendChild(li);
        });
    } catch (error) {
        message.textContent = error.message;
    }
}

taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = taskTitle.value.trim();

    if (!title) return;

    try {
        const response = await fetch("/api/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Could not create task");
        }

        taskTitle.value = "";
        message.textContent = "";
        await loadTasks();
    } catch (error) {
        message.textContent = error.message;
    }
});

async function updateTask(task, completed) {
    try {
        const response = await fetch(`/api/tasks/${task.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: task.title,
                completed
            })
        });

        if (!response.ok) {
            throw new Error("Could not update task");
        }

        await loadTasks();
    } catch (error) {
        message.textContent = error.message;
    }
}

async function deleteTask(id) {
    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Could not delete task");
        }

        await loadTasks();
    } catch (error) {
        message.textContent = error.message;
    }
}

loadTasks();