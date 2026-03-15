let todoList = [];

function addTodo(){

const nameInput = document.querySelector('.js-name-input');
const dateInput = document.querySelector('.js-date-input');

const name = nameInput.value;
const date = dateInput.value;

todoList.push({
name:name,
date:date
});

renderTodoList();

nameInput.value='';
dateInput.value='';
}

function renderTodoList(){

let todoHTML='';

for(let i=0;i<todoList.length;i++){

const todo = todoList[i];

todoHTML += `
<div class="todo-row">
<div>${todo.name}</div>
<div>${todo.date}</div>
<button class="delete-button" onclick="
todoList.splice(${i},1);
renderTodoList();
">Delete</button>
</div>
`;

}

document.querySelector('.js-todo-list').innerHTML = todoHTML;

}