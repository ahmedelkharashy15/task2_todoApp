// Logic variables
var data = [];
var counter = 0;

// HTML Elements
var taskInput = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");

// Adding new task function
const addTask = () => {
  var task = taskInput.value;  // getting the input field value
  // creating an object for the task if the value of input field not empty
  if (task !== "" && task !== " ") {
    data[counter] = {
      id: counter,
      name: task,
      done: false
    };
    counter++;
    taskInput.value = "";  // empting the input field for the user to add new task
    drawingList();  // excuting the displaying list function after adding the new task
  }
}

// Executing the Adding function when the adding button is clicked
addBtn.addEventListener("click" , addTask);

// Displaying the tasks list function
const drawingList = () => {
  taskList.innerHTML = "";  // firstly, empting the displaying list to add the new changes
  for (let j = 0; j < data.length; j++) {
    if (typeof data[j] !== "undefined") {
      // creating list item for each task including the task name and buttons for toggling and deleting
      var listItem = document.createElement("li");
      listItem.innerHTML = `
        <p id="itemName">${data[j].name}</p>
        <div>
          <button class="list-item-btn" onclick='toggleTask(${j})'>Toggle</button>
          <button class="list-item-btn delete-btn" onclick='deleteTask(${j})'>Delete</button>
        </div>
      `
      var itemName = listItem.querySelector("#itemName")  // the task name in the <p> tag
      // just styling the name of the task not the whole list item
      if (data[j].done === true) {
        itemName.style.textDecoration = "line-through";
        itemName.style.color = "gray"
      }
      taskList.appendChild(listItem);  // adding the list item to the tasks list
    }
  }
}

// Toggling function
const toggleTask = (i) => {
  if (data[i].done === false) {
    data[i].done = true;
  } else {
    data[i].done = false;
  }
  drawingList();
}

// Deleting task from the list function
const deleteTask = (i) => {
  data.splice(i,1);
  drawingList();
}

// Receiving message in console every 10 sec if all tasks in the list are done
setInterval(() => {
  var allDone = true;
  for (let i = 0; i < data.length; i++) {
    if (data[i] && data[i].done === false) {
      allDone = false;
    }
  }
  if (allDone && data.length > 0) {
    console.log("All tasks done!");
  }
}, 10000);