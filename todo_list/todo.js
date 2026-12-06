window.onload = function() {

    document.querySelector("#push").onclick = function() {

        let input = document.querySelector("#newtask input");
        let taskText = input.value.trim();

        if (taskText.length === 0) {
            alert("Введите название задачи!");
        }
        else {
            let task = document.createElement("div");
            task.className = "task";

            let span = document.createElement("span");
            span.textContent = taskText;

            let button = document.createElement("button");
            button.className = "delete";
            button.setAttribute("aria-label", "Удалить задачу");

            button.innerHTML = `
                <svg viewBox="0 0 24 24" width="20" height="20"
                     fill="none" stroke="currentColor"
                     stroke-width="2" stroke-linecap="round"
                     stroke-linejoin="round">
                    <path d="M3 6h18"/>
                    <path d="M8 6V4h8v2"/>
                    <path d="M19 6l-1 14H6L5 6"/>
                    <path d="M10 11v5M14 11v5"/>
                </svg>
            `;

            button.onclick = function() {
                task.remove();
            };

            task.appendChild(span);
            task.appendChild(button);

            document.querySelector("#tasks").appendChild(task);

            input.value = "";
        }
    };
};
