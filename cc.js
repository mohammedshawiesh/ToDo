let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const input = document.getElementById("taskInput");
const priority = document.getElementById("priority");

const todoDiv = document.getElementById("todo");
const doingDiv = document.getElementById("doing");
const doneDiv = document.getElementById("done");

const todoCount = document.getElementById("todoCount");
const doingCount = document.getElementById("doingCount");
const doneCount = document.getElementById("doneCount");

// إضافة مهمة
document.getElementById("addBtn").addEventListener("click", function () {
    if (input.value.trim() === "") {
        alert("اكتب مهمة أول");
        return;
    }

    let task = {
        id: Date.now(),
        title: input.value,
        priority: priority.value,
        status: "todo"
    };

    tasks.push(task);
    saveTasks();
    displayTasks();
    input.value = "";
});

// حذف الكل
document.getElementById("deleteAll").addEventListener("click", function () {
    tasks = [];
    saveTasks();
    displayTasks();
});

// حفظ
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// عرض المهام
function displayTasks() {
    todoDiv.innerHTML = "";
    doingDiv.innerHTML = "";
    doneDiv.innerHTML = "";

    let todo = 0, doing = 0, done = 0;

    tasks.forEach(task => {
        let div = document.createElement("div");
        div.className = "task";

        // 🎨 تحديد اللون حسب الأولوية
        if (task.priority === "low") {
            div.classList.add("low");
        } else if (task.priority === "medium") {
            div.classList.add("medium");
        } else {
            div.classList.add("high");
        }

        div.innerHTML = `
            <p>${task.title}</p>
            <small>${getPriorityText(task.priority)}</small><br>

            ${task.status !== "done" ? `<button class="done" onclick="moveToDone(${task.id})">تم</button>` : ""}
            ${task.status === "todo" ? `<button class="move" onclick="moveToDoing(${task.id})">ابدأ</button>` : ""}
            <button class="delete" onclick="deleteTask(${task.id})">حذف</button>
        `;

        if (task.status === "todo") {
            todoDiv.appendChild(div);
            todo++;
        } else if (task.status === "doing") {
            doingDiv.appendChild(div);
            doing++;
        } else {
            doneDiv.appendChild(div);
            done++;
        }
    });

    todoCount.textContent = todo;
    doingCount.textContent = doing;
    doneCount.textContent = done;
}

// تحويل النص العربي
function getPriorityText(p) {
    if (p === "low") return "أولوية منخفضة";
    if (p === "medium") return "أولوية متوسطة";
    return "أولوية قصوى";
}

// نقل إلى Doing
function moveToDoing(id) {
    tasks = tasks.map(t => t.id === id ? {...t, status: "doing"} : t);
    saveTasks();
    displayTasks();
}

// نقل إلى Done
function moveToDone(id) {
    tasks = tasks.map(t => t.id === id ? {...t, status: "done"} : t);
    saveTasks();
    displayTasks();
}

// حذف مهمة
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    displayTasks();
}

// أول تحميل
displayTasks();