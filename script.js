// To-Do with Local Storage
function addTask() {
    let task = document.getElementById("task").value;
    let list = document.getElementById("list");

    let li = document.createElement("li");
    li.innerText = task;
    list.appendChild(li);

    localStorage.setItem("tasks", list.innerHTML);
}

window.onload = () => {
    list.innerHTML = localStorage.getItem("tasks") || "";
};

// Product Sorting
function sortLow() {
    let ul = document.getElementById("products");
    let items = Array.from(ul.children);

    items.sort((a, b) => a.dataset.price - b.dataset.price);
    ul.innerHTML = "";
    items.forEach(i => ul.appendChild(i));
}