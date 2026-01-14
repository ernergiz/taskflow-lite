let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let deletedTasks = JSON.parse(localStorage.getItem("deletedTasks")) || [];
let currentFilter = "all";
let draggedTaskId = null;

function saveAll() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("deletedTasks", JSON.stringify(deletedTasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();
    if (!text) return;

    tasks.push({
        id: Date.now(),
        text,
        done: false,
        createdAt: new Date(),
        completedAt: null
    });

    input.value = "";
    saveAll();
    renderTasks();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    task.done = !task.done;
    task.completedAt = task.done ? new Date() : null;

    saveAll();
    renderTasks();
}

function deleteTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    task.deletedAt = new Date();
    deletedTasks.unshift(task);
    tasks = tasks.filter(t => t.id !== id);

    saveAll();
    renderTasks();
}

function filterTasks(type) {
    currentFilter = type;
    renderTasks();
}

function formatDate(date) {
    return new Date(date).toLocaleString("tr-TR", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function renderTasks() {
    const list = document.getElementById("taskList");
    const emptyMessage = document.getElementById("emptyMessage");
    const dragHint = document.getElementById("dragHint");

    list.innerHTML = "";

    const filtered = tasks.filter(t => {
        if (currentFilter === "active") return !t.done;
        if (currentFilter === "done") return t.done;
        return true;
    });

    /* === EMPTY MESSAGE === */
    emptyMessage.style.display = filtered.length === 0 ? "block" : "none";
    dragHint.style.display = tasks.length > 1 ? "block" : "none";

    filtered.forEach(task => {
        const li = document.createElement("li");
        if (task.done) li.classList.add("done");

        /* === DRAG & DROP === */
        li.draggable = true;

        li.addEventListener("dragstart", () => {
            draggedTaskId = task.id;
        });

        li.addEventListener("dragover", e => e.preventDefault());

        li.addEventListener("drop", () => {
            if (draggedTaskId === task.id) return;

            const fromIndex = tasks.findIndex(t => t.id === draggedTaskId);
            const toIndex = tasks.findIndex(t => t.id === task.id);

            const moved = tasks.splice(fromIndex, 1)[0];
            tasks.splice(toIndex, 0, moved);

            saveAll();
            renderTasks();
        });

    

        const left = document.createElement("label");
        left.className = "task-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.onchange = () => toggleTask(task.id);

        left.appendChild(checkbox);


        checkbox.style.cursor = "pointer";
        checkbox.style.width = "18px";
        checkbox.style.height = "18px";


        checkbox.addEventListener("mousedown", e => e.stopPropagation());

        const textBox = document.createElement("div");
        textBox.style.display = "flex";
        textBox.style.flexDirection = "column";

        const span = document.createElement("span");
        span.innerText = task.text;

        const date = document.createElement("small");
        date.style.opacity = "0.6";
        date.style.fontSize = "12px";
        date.innerText = task.done && task.completedAt
            ? "Tamamlandı: " + formatDate(task.completedAt)
            : "Eklenme: " + formatDate(task.createdAt);

        textBox.appendChild(span);
        textBox.appendChild(date);

        left.appendChild(checkbox);
        left.appendChild(textBox);

        const btn = document.createElement("button");
        btn.className = "delete-btn";
        btn.innerText = "✕";
        btn.onclick = () => deleteTask(task.id);

        btn.addEventListener("mousedown", e => e.stopPropagation());

        li.appendChild(left);
        li.appendChild(btn);
        list.appendChild(li);
    });

    updateUI();
}

function updateUI() {
    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;
    const percent = total === 0 ? 0 : (done / total) * 100;

    document.getElementById("totalTasks").innerText = total;
    document.getElementById("doneTasks").innerText = done;
    document.getElementById("bigProgress").style.height = percent + "%";

    const focus = tasks.find(t => !t.done);
    document.getElementById("focusText").innerText =
        focus ? focus.text : "Bir görev ekleyerek başla 🚀";
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "/login.html";
}

renderTasks();
