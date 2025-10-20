const path = "https://jsonplaceholder.typicode.com/todos/";
let counter = 1;

const button = document.getElementById("addButton");
const todoList = document.getElementById("todo-list");

let todos = new Array();

async function fetchData() {
	let response = await fetch(path + counter);
	let data = await response.json();
	todos.push(data);
	console.log(todos);
}

button.addEventListener("click", async () => {
	await fetchData();
	const newItem = document.createElement("li");
	newItem.textContent = todos[todos.length - 1].title;
	todoList.appendChild(newItem);
	counter += 1;
});
