// ============================
// Date & Time
// ============================

function updateDateTime() {

    const now = new Date();

    const currentDate = now.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const currentTime = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    document.getElementById("current-date").innerText = currentDate;
    document.getElementById("current-time").innerText = currentTime;
}

updateDateTime();
setInterval(updateDateTime, 1000);


// ============================
// DOM Elements
// ============================

const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");

const emptyMessage = document.getElementById("emptyMessage");


// ============================
// Add Task
// ============================

addTaskBtn.addEventListener("click", function () {

    const title = document.getElementById("taskTitle").value.trim();
    const subject = document.getElementById("taskSubject").value.trim();
    const priority = document.getElementById("taskPriority").value;

    if (title === "" || subject === "" || priority === "") {
        alert("Please fill all fields.");
        return;
    }

    const task = document.createElement("div");

    task.className = "task-card";

    task.innerHTML = `
        <h5>${title}</h5>

        <p><strong>Subject:</strong> ${subject}</p>

        <p><strong>Priority:</strong> ${priority}</p>

        <p><strong>Status:</strong> <span class="status">Pending</span></p>

        <div class="button-group">
            <button class="complete-btn">Complete</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    taskList.appendChild(task);

    // Clear Input
    document.getElementById("taskTitle").value = "";
    document.getElementById("taskSubject").value = "";
    document.getElementById("taskPriority").value = "";

    checkEmptyTask();
    updateCounter();



    // ============================
    // Complete Button
    // ============================

    const completeBtn = task.querySelector(".complete-btn");
    const status = task.querySelector(".status");

    completeBtn.addEventListener("click", function () {

        status.innerText = "Completed";

        task.classList.add("completed-task");

        completeBtn.innerText = "Completed";
        completeBtn.disabled = true;

        updateCounter();

    });



    // ============================
    // Delete Button
    // ============================

    const deleteBtn = task.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function () {

        task.remove();

        checkEmptyTask();
        updateCounter();

    });

});



// ============================
// Filter Buttons
// ============================

// All

allBtn.addEventListener("click", function () {

    const tasks = document.querySelectorAll(".task-card");

    tasks.forEach(function (task) {

        task.style.display = "block";

    });

});



// Completed

completedBtn.addEventListener("click", function () {

    const tasks = document.querySelectorAll(".task-card");

    tasks.forEach(function (task) {

        const status = task.querySelector(".status").innerText;

        if (status === "Completed") {

            task.style.display = "block";

        }
        else {

            task.style.display = "none";

        }

    });

});



// Pending

pendingBtn.addEventListener("click", function () {

    const tasks = document.querySelectorAll(".task-card");

    tasks.forEach(function (task) {

        const status = task.querySelector(".status").innerText;

        if (status === "Pending") {

            task.style.display = "block";

        }
        else {

            task.style.display = "none";

        }

    });

});



// ============================
// Counter
// ============================

function updateCounter() {

    const tasks = document.querySelectorAll(".task-card");
    const completed = document.querySelectorAll(".completed-task");

    const pending = tasks.length - completed.length;

    document.getElementById("totalTask").innerText = tasks.length;
    document.getElementById("completedTask").innerText = completed.length;
    document.getElementById("pendingTask").innerText = pending;

}



// ============================
// Empty Message
// ============================

function checkEmptyTask() {

    if (taskList.children.length === 0) {

        emptyMessage.style.display = "block";

    }
    else {

        emptyMessage.style.display = "none";

    }

}



// ============================
// Initial Call
// ============================

checkEmptyTask();
updateCounter();