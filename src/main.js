
const lightModeToggleIcon = document.querySelector(".todo-app-icon-light")
const darkModeToggleIcon = document.querySelector(".todo-app-icon-dark")
const newTask = document.querySelector(".todo-app-task input[type='text']")
const todoTasksContainer = document.querySelector(".todo-app-tasks-wrapper")
const todoTasksCounter = document.querySelector(".todo-app-tasks-counter span");
const todoTasksAll = document.querySelector(".todo-app-btn--all");
const todoTasksActive = document.querySelector(".todo-app-btn--active");
const todoTasksCompleted = document.querySelector(".todo-app-btn--completed");
const todoTasksClearCompleted = document.querySelector(".todo-app-clear-completed");
const todoCtaBtns = document.querySelectorAll(".todo-app-footer .todo-app-cta button");

let tasks = JSON.parse(localStorage.getItem("tasks"))

// let tasks = [
//   { id: 1, text: "Learn JS", completed: true },
//   { id: 2, text: "Pomorodoro 2x", completed: false },
//   { id: 3, text: "Workout", completed: false },
//   { id: 4, text: "Get Car Fixed", completed: true },
//   { id: 5, text: "Buy BMW", completed: true },
// ]


let taskId = 0;

if(tasks) {
  
} else {
   tasks = [
    { id: 0, text: "Learn JS", completed: true }, 
    { id: 1, text: "Pomorodoro 2x", completed: false },
    { id: 2, text: "Workout", completed: false },
    { id: 3, text: "Get Car Fixed", completed: true },
    { id: 4, text: "Buy BMW", completed: true },
  ];
}

let activeFilter = "";
// true = 4
// false = 1


// let value = todoCtaBtns.forEach(btn => {
//   console.log("Buttons are ", btn.dataset.filter)
// })

function renderTasks() {
  let StaticTasks = todoTasksContainer.querySelectorAll(".todo-app-task");

  StaticTasks.forEach(task => {
    task.remove();
  });

  if(activeFilter == "active") {
    let uncompletedTasks = tasks.filter(task => !task.completed);

    uncompletedTasks.forEach((task) => {
      createElement(task)
    })

  }else if(activeFilter === "completedTasks") {
    let completedTasks = tasks.filter(task => task.completed);

    completedTasks.forEach((task,index) => {
      createElement(task)
      if(task.completed === true) {
        let tasks = todoTasksContainer.querySelectorAll(".todo-app-task");
        let checkbox = todoTasksContainer.querySelectorAll("input[type='checkbox']");

        tasks[index].classList.add("todo-app-task-completed");
        checkbox[index].checked = true;
      }
    })

  } else {
    tasks.forEach((task,index) => {
    createElement(task);

    if(task.completed === true) {
      let tasks = todoTasksContainer.querySelectorAll(".todo-app-task");
      let checkbox = todoTasksContainer.querySelectorAll("input[type='checkbox']");

      tasks[index].classList.add("todo-app-task-completed");
      checkbox[index].checked = true;
      }
    });
  }

  localStorage.setItem('tasks', JSON.stringify(tasks))
}

renderTasks()

function createElement(newTask) {
  if(newTask !== "") {
    const todoAppTask = document.createElement("div")
    todoAppTask.classList.add('todo-app-task');
    todoAppTask.dataset.id = newTask.id;

    const todoAppInputWrapper = document.createElement("div")
    todoAppInputWrapper.classList.add('todo-app-add-inputs-wrapper')
    
    const inputcheckboxElement = document.createElement('input');
    inputcheckboxElement.type = 'checkbox';

    const inputTextElement = document.createElement("input")
    inputTextElement.type = 'text';
    inputTextElement.value = newTask.text.trim();
    todoAppInputWrapper.append(inputcheckboxElement)
    todoAppInputWrapper.append(inputTextElement)

    const todoAppDeleteTask = document.createElement('button')
    todoAppDeleteTask.classList.add('todo-app-delete-task')

    todoAppDeleteTask.innerHTML = ` 
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="Combined Shape 2">
          <path id="Combined Shape" fill-rule="evenodd" clip-rule="evenodd" d="M17.6777 0.707107L16.9706 0L8.83883 8.13173L0.707107 0L0 0.707107L8.13173 8.83883L0 16.9706L0.707106 17.6777L8.83883 9.54594L16.9706 17.6777L17.6777 16.9706L9.54594 8.83883L17.6777 0.707107Z" fill="#494C6B"/>
        </g>
      </svg>
    `
    todoAppTask.append(todoAppInputWrapper)
    todoAppTask.append(todoAppDeleteTask)
    todoTasksContainer.append(todoAppTask)

    updateCount();
  }
}

lightModeToggleIcon.addEventListener('click', function(){
  lightModeToggleIcon.classList.remove("active")
  darkModeToggleIcon.classList.add("active")
})

darkModeToggleIcon.addEventListener('click', function() {
  lightModeToggleIcon.classList.add("active")
  darkModeToggleIcon.classList.remove("active")
})

function todoList() {
  const todoTasks = document.querySelectorAll(".todo-app-tasks-wrapper .todo-app-task");
  return todoTasks
}

function updateCount() {
  const filteredTasks = tasks.filter(task => !task.completed)
  todoTasksCounter.textContent = filteredTasks.length;
}

todoTasksContainer.addEventListener('click', function(event) {
  if(event.target.closest('.todo-app-delete-task')) {
    const todoEl = event.target.closest(".todo-app-task")
    const todoId = Number(todoEl.dataset.id);
    tasks = remove(tasks, todoId);
    todoEl.remove();

    renderTasks()
    updateCount();
  }

  if(event.target.type === 'checkbox') {
    const todoEl = event.target.closest(".todo-app-task");
    const todoId = Number(todoEl.dataset.id);
    tasks = toggle(tasks, todoId)
    renderTasks();  
    updateCount();
  }
})

updateCount()

newTask.addEventListener("keydown", function(event) {
  if(event.code === "Enter" && newTask.value.trim() !== "") {
    tasks.id = tasks.forEach(task => {
      task.id = taskId++
    })

    tasks.push({ id: taskId, text: newTask.value, completed: false });
    taskId = 0; 

    console.log(tasks)
    renderTasks()
    newTask.value = "";
  }
})

todoTasksAll.addEventListener('click', function() {
  activeFilter = "all"  
  renderTasks()
})

todoTasksActive.addEventListener('click', function() {
  activeFilter = "active"
  renderTasks();
})

todoTasksCompleted.addEventListener('click', function() {
  activeFilter = "completedTasks"
  renderTasks();
})

todoTasksClearCompleted.addEventListener('click', function(event) {
  const filteredTasks = tasks.filter(task => !task.completed);
  tasks = filteredTasks;

  renderTasks();  
  updateCount();
})

function todoText() {
  const todoTasks = todoList();
  const arrayTodoTasks = Array.from(todoTasks);

  const arrayTodoText = arrayTodoTasks.map((task) => {
    const todoTaskText = task.querySelector("input[type='text']");
    return todoTaskText.value
  });

  return arrayTodoText
}

function toggle(tasks,id) {
  const selectedArray = tasks.map((task) => {
    if(task.id === id) {
      let updatedTestdata = {
        id: task.id,
        text: task.text,
        completed: !task.completed
      };

      return updatedTestdata
    }
    return task
  })

  return selectedArray
}

function remove(tasks,id) {
  let filteredTasks = tasks.filter(task => task.id !== id);

  //task.id = 2
  //id = 3

  // 2 !== 3;

  return filteredTasks
}

// let result = todoText()
// console.log(result)