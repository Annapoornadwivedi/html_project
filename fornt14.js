// Select element by ID
let heading = document.getElementById("title");

// Select element by class
let para = document.querySelector(".text");

function changeContent() {
  heading.innerText = "DOM Updated!";
  heading.style.color = "blue";

  para.innerHTML = "Text changed using JavaScript";
  para.style.fontSize = "18px";
}
