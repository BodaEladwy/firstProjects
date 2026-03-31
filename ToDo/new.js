// Create selectors
const body = document.querySelector("body");
const inPutBtn = document.querySelector("#inPutBtn");
const theInput = document.querySelector(".tasks");
const myDiv = document.querySelector(".manyTasks");
const footer = document.querySelector("footer");
const colorBtns = document.querySelectorAll(".theme-buttons button");
const toRemoveBtns = ["light", "default", "dark"];
const time = document.querySelector(".time");

// Live time
function updateLocalTime() {
  const now = new Date();
  time.textContent = now.toLocaleTimeString();
}
updateLocalTime();
setInterval(updateLocalTime, 1000);

// Function to save all tasks
function saveTasks() {
  localStorage.setItem("task", myDiv.innerHTML);
}

// Add new task
inPutBtn.addEventListener("click", theInputFunc);

function theInputFunc() {
  if (theInput.value === "") {
    footer.textContent = "Please fill the empty field!";
  } else {
    footer.textContent = "";

    // Create new p and buttons
    const newP = document.createElement("p");
    const deleteBtn = document.createElement("button");
    const doneBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    doneBtn.innerHTML = '<i class="fas fa-check"></i>';
    deleteBtn.classList.add("deleteBtnClass");
    doneBtn.classList.add("doneBtnClass");
    newP.textContent = theInput.value;

    // Append buttons and paragraph
    newP.appendChild(deleteBtn);
    newP.appendChild(doneBtn);
    myDiv.appendChild(newP);

    // Save updated list
    saveTasks();

    // Clear input
    theInput.value = "";
  }
}

// Delete Button
myDiv.addEventListener("click", function (e) {
  if (e.target.closest(".deleteBtnClass")) {
    e.target.closest("p").remove();
    saveTasks();
  }
// Done Button
  if (e.target.closest(".doneBtnClass")) {
    e.target.closest("p").classList.add("done");
    saveTasks();
  }
});

// Enter to add task
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") theInputFunc();
});

// Color changer and save in localStorage
colorBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedColor = btn.dataset.theme;
    body.classList.remove(...toRemoveBtns);
    body.classList.add(selectedColor);
    localStorage.setItem("color", selectedColor);
  });
});

// Load saved tasks and color
myDiv.innerHTML = localStorage.getItem("task") || "";
const savedColor = localStorage.getItem("color");
if (savedColor) body.classList.add(savedColor);
