// DOM

/*
Creating
Reading
Updating
Deleting
*/

// referencing the item in the html inside the css file
// we do that using selector

// document.getElementById // fetches the first item that matches the id
// document.getElementsByClassName // fetches all items that matchs the class name
// document.getElementsByTagName // h1, h2, p, etc get everything
// document.querySelector // gets the first item that matches. css class, id, tagname, etc
// document.querySelectorAll // get all items that matches.

// class is a reserve keyword

// console.log(window)
// console.log( document)

// const myDiv = document.getElementById("myDiv")
// const addBtn = document.getElementsByClassName("addBtn")
// const myInput = document.querySelector("myInput")
// const input = document.querySelectorAll("input")

// console.log("myDiv", myDiv)
// console.log("addBtn", addBtn)
// console.log("myInput", myInput)
// console.log("input", input)

const input = document.getElementById("myInput");
const addBtn = document.getElementById("addBtn");
const ul = document.getElementById("ul");

console.log("ul", ul);

// function onClickBtn() {
//   console.log("this function");
// }

// input.addEventListener("keydown", ()=>{
//     console.log(input.value)
// })

// save the items to local storage
// read and show the items from local storage

let todoData = [];

// read operation

const getAllTodos = () => {
  const rawTodoData = localStorage.getItem("todoData");
  // string

  console.log("rawTodoData", rawTodoData);

  // pass != parse

  // parse = converting from one type/state to another
  todoData = rawTodoData ? JSON.parse(rawTodoData) : [];
  console.log("todoData", todoData);

  // JSON.parse(rawTodoData) convert the rawTodoData string to JavaScript object notation

  let li = document.createElement("li");

  const todoHtml = todoData.map((todo) => {
    return ` <li>${todo}</li>   `;
  }).join("");

  ul.innerHTML  =todoHtml;

  console.log("todoHtml", todoHtml);
};

// create
addBtn.addEventListener("click", () => {
  console.log("input value", input.value);

  //   todoData.push(input.value)

  todoData = [...todoData, input.value];

  const data = JSON.stringify(todoData);

  localStorage.setItem("todoData", data);

  getAllTodos();

  //   let li = document.createElement("li");

  // //   <span>this</span>

  // console.log("li", li);

  // //   li.innerHTML = input.value; // add an html element as a child of another html
  //   li.innerText = input.value;
  // //   li.textContent = input.value;

  //   ul[0].appendChild(li);
});

getAllTodos();
