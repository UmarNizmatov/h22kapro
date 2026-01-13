function hello(e) {
  e.preventDefault();

  let name = document.querySelector("input").value;
  let text = document.querySelector(".text");
  text.style.color = "red";
  text.style.fontSize = "20px";
  text.innerHTML = "Hello " + name;
  alert("Hello " + name);
}

let btn = document.querySelector(".btn");
console.log(btn);
let input = document.querySelector("input");
input.setAttribute("required", "");
console.log(btn.previousElementSibling);
console.log(btn.previousSibling);
console.log(btn.nextElementSibling);
console.log(btn.nextSibling);
console.log(btn.parentElement);
console.log(btn.parentElement.children);
btn.classList.add("btnnn");
btn.classList.remove("btn");
console.log(btn.classList);
LargestContentfulPaint