"use strict";

(function () {
    const form = document.getElementById("todo-form");
    const input = document.getElementById("todo-input");
    const list = document.getElementById("todo-list");

    function createTaskElement(text) {
        const li = document.createElement("li");
        
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.addEventListener("change", function () {
            li.classList.toggle("completed");
        });

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = text;
        span.addEventListener("click", function () {
            checkbox.checked = !checkbox.checked;
            li.classList.toggle("completed");
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Видалити";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", function () {
            list.removeChild(li);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        return li;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        
        const taskText = input.value.trim();
        
        if (taskText !== "") {
            const newTask = createTaskElement(taskText);
            list.appendChild(newTask);
            input.value = "";
            input.focus();
        }
    });
}());