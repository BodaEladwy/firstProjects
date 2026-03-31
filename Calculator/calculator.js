    // getting elements
    let result = document.querySelector(".result")
    let symbols = [".","+","-","/","*",""]
    let modeChanger = document.getElementById("mode")
    
    
    
    //logic
document.querySelectorAll(".buttons button").forEach(btn => {
  if (!["=", "C", "AC"].includes(btn.innerText)) {
    btn.addEventListener("click", () => calculate(btn));
  }
});


// no symbols as start neither twice
function calculate(e){
  let value = e.innerText;
  let lastNumber = result.textContent.slice(-1)
  if (symbols.includes(lastNumber) && symbols.includes(value) )return ; 
  result.textContent += value}
  
  
  
  //AC 
function clearAll(){          
  result.textContent = ""
}

//C

function clearOne(){
  result.textContent = result.textContent.slice(0,-1)
}


//sum the result and show
function sum(){
  let expression = result.textContent ;
  try {
    result.textContent = eval(expression);
  } catch {
    result.textContent ="Error";
    console.error("Error") ;
    
  }
  
  
};
// switch dark mode
function change(){
  document.body.classList.toggle("light-mode");
  modeChanger.textContent = 
  document.body.classList.contains("light-mode") ? "Dark mode" : "Light mode";
}
// document.getElementById("random").addEventListener("click",changeColor)
// function changeColor(){
//   document.querySelector("body").classList.add("changerr")
//   document.querySelector("button").classList.add("changerr")
  
// }



document.addEventListener("keydown", function(e) {
  const key = e.key;
  
  if ("0123456789+-*/.".includes(key)) {
    calculate({ innerText: key });
  } else if (key === "Enter") {
    sum();
  } else if (key === "Backspace") {
    clearOne();
  } else if (key === "Escape") {
    clearAll();
  }  else if (key === "Tab") {
    e.preventDefault();}
  });
  

  document.querySelector("#clearAll").addEventListener("click", clearAll);
  document.querySelector("#clearOne").addEventListener("click", clearOne);
document.querySelector("#mode").addEventListener("click",change)
 