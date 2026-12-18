alert('hi');
confirm('Are you sure?');
prompt('Enter your name');
const container = document.createElement("div");
container.setAttribute("id", "main-container");
container.setAttribute("class", "wrapper");
const heading = document.createElement("h1");
heading.textContent = "Dynamic Heading";
heading.setAttribute("class", "main-title");
const button = document.createElement("button");
button.textContent = "Click Me";
button.setAttribute("type", "button");
button.setAttribute("disabled", "true");
container.appendChild(heading);
container.appendChild(button);
document.body.appendChild(container);
const box = document.createElement("div");
box.setAttribute("id", "dynamic-box");
box.textContent = "ClassList Demo Box";
box.classList.add("box-style", "active-card");
box.classList.remove("active-card");
box.classList.toggle("active-card");
const hasStyle = box.classList.contains("box-style");
console.log(hasStyle); 
const hasActive = box.classList.contains("active-card");
console.log(hasActive); 
document.body.appendChild(box);


