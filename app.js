const inputBox = document.querySelector('.input-box');
const addBtn = document.querySelector('.add-btn');
const taskListContainer = document.querySelector('.taskList-container');

const savedTasks = localStorage.getItem('tasks_list');
let tasks = savedTasks ? JSON.parse(savedTasks) :
[
  {
  completed: false,
  prompt: "Example: Wash the dishes"
  }
];

renderTasks();

function renderTasks(){
  taskListContainer.innerHTML = '';

  tasks.forEach(task => {
    const taskChildElement = `
    <li class="task">
      <input class="checkbox" type="checkbox" ${task.completed ? 'checked' : ''}>
      <div class="task-prompt ${task.completed ? 'completed' : ''}" >${task.prompt}</div>
      <button class="delete-btn">Delete</button>
    </li>
  `;
    taskListContainer.insertAdjacentHTML('beforeend', taskChildElement);
  })
  
  localStorage.setItem('tasks_list', JSON.stringify(tasks));
}

function addTask(){
  let userInput = inputBox.value;
  if(!userInput || userInput.trim() === ""){
    alert('Task cannot be empty!');
    return;
  }
  tasks.push({completed: false, prompt: userInput});
  inputBox.value = '';

  renderTasks();
}

addBtn.addEventListener('click', () => addTask());
taskListContainer.addEventListener('click', (e) => {
  const clickedItem = e.target;

  const parent = clickedItem.closest('li');
  const taskPromptContainer = parent.querySelector('.task-prompt');
  const taskIndex = tasks.findIndex(task=> task.prompt === taskPromptContainer.textContent);

  if(clickedItem.classList.contains('checkbox')){
    tasks[taskIndex].completed = clickedItem.checked;
  }

  if(clickedItem.classList.contains('delete-btn')){
    tasks.splice(taskIndex, 1);
  }

  renderTasks();
})