const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Menambahkan tugas
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return alert("Tugas tidak boleh kosong!");

    const li = document.createElement("li");
    li.innerHTML = `
        <span onclick="toggleComplete(this)">${taskText}</span>
        <button onclick="removeTask(this)">Hapus</button>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
}

// Menandai tugas selesai
function toggleComplete(element) {
    element.classList.toggle("completed");
}

// Menghapus tugas
function removeTask(button) {
    button.parentElement.remove();
}
