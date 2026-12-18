"use strict";
console.log("\nArray Methods\n");
const numbers =[10,20,30,40,56,78,90,100];
const evenNumbers = numbers.filter(num => num >80);
console.log(evenNumbers); 
const doubledNumbers = numbers.map(num => num + 2);
console.log(doubledNumbers); 
const totalSum = numbers.reduce((accumulator, num) => accumulator + num, 0);
console.log(totalSum); 
console.log("\nArrow Function\n");
const greet = name => `Hello ${name}`;
console.log(greet("John"));
const add = (a, b) => a + b;
console.log(add(5, 10));
console.log("\nSpread Operator\n");
const arr1 =[1,2,3,4,5,6,7,8,9,10];
const arr2 =[21,22,23,24,25,26,27,28,29,30];
const combinedArray = [...arr1, ...arr2];
console.log(combinedArray); 
const user = { name: "Alex", age: 25 };
const updatedUser = { ...user, city: "Surat" };
console.log(updatedUser); 
console.log("\nRest Operator\n");
const sumAll = (...numbers) => {
    return numbers.reduce((total, num) => total + num, 0);
};
console.log(sumAll(1, 2)); 
console.log(sumAll(1, 2, 3, 4, 5)); 
console.log("\nCurrying\n");
function step1(a) { 
    return function step2(b) {
        return a * b;
    };
}

const result = step1(5)(4);
console.log("\nCallback\n");
function greet2(name, callback) {
    console.log("Hello " + name);
    callback();
}

function sayGoodbye() {
    console.log("Goodbye!");
}

greet2("Alex", sayGoodbye);
console.log("\nHigh Order Function\n");
function mainFunction(callback) {
    callback();
}

function hello() {
    console.log("Hello HOF!");
}

mainFunction(hello);

function runner(num1, num2, action) {
    return action(num1, num2);
}

function sum(p, q) {
    return p + q;
}

function product(p, q) {
    return p * q;
}

console.log(runner(5, 3, sum));
console.log(runner(5, 3, product));
console.log("\nFor of\n");
const colors = ["Red", "Green", "Blue"];

for (const color of colors) {
    console.log(color);
}
console.log("\nfor in\n");
const user4 = { name: "Alex", age: 25, city: "Surat" };

for (const key in user4) {
    console.log(key + ": " + user4[key]);
}
console.log("\nShallow copy issue with nested object\n");
const original = {
    name: "Alex",
    address: { city: "Surat" }
};

const copy = { ...original };

copy.name = "Bob";
copy.address.city = "Mumbai";

console.log(original.name);         
console.log(original.address.city); 
console.log("\nDeep copy\n");
const original1 = {
    name: "Alex",
    address: { city: "Surat" }
};

const copy1 = JSON.parse(JSON.stringify(original1));

copy1.name = "Bob";
copy1.address.city = "Mumbai";

console.log(original1.name);         
console.log(original1.address.city); 

console.log("\nShadow Variable\n");
let name = "Alex"; 
function greet3() {
    let name = "Bob"; 
    console.log(name); 
}
greet3();
console.log(name); 
console.log("\nArray Destructuring\n")
const colors3 = ["Red", "Green", "Blue"];
const [firstColor, secondColor,thirdColor] = colors3;
console.log(firstColor); 
console.log(secondColor); 
console.log("\n Func Expression \n");
let x=function() {
    console.log("Anonymous");
}
x();
console.log("\n IIFE \n");
(function() {
    console.log("Executed Immediately");
})();
console.log("\n String Methods \n");
const text = "Hello World";
console.log(text.toUpperCase()); 
console.log(text.toLowerCase()); 
console.log(text.includes("World")); 
console.log(text.replace("World", "Surat")); 
console.log(text.split(" "));
console.log("\n Math Methods \n");
console.log(Math.round(4.7)); 
console.log(Math.round(4.3)); 
console.log(Math.ceil(4.1)); 
console.log(Math.floor(4.9)); 
console.log(Math.random()); 
console.log("\n Array Methods \n");
const fruits = ["Apple", "Banana"];
fruits.push("Orange");
console.log(fruits); 
fruits.pop();
console.log(fruits); 
const index = fruits.indexOf("Banana");
console.log(index); 
const joinedText = fruits.join(" - ");
console.log(joinedText); 
console.log("\n Lexical Scope \n");
function outer() {
    const username = "Alex";    
    function inner() {
        console.log(username);
    }    
    inner();
}
outer();
console.log("\n Closures \n");
function createCounter() {
    let count = 0;    
    return function() {
        count++;
        console.log(count);
    };
}
const counter = createCounter();
counter();
counter();
console.log("\n Hoisting \n")
console.log(username); 
var username = "Alex";
console.log(username); 
//console.log(age); 
let age = 25;
greet5(); 
function greet5() {
    console.log("Hello Hoisting!");
}
console.log("\n MultiD  Array \n");
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [5, 6, 2]
];
console.log(matrix[0][0]); 
console.log(matrix[1][1]); 
console.log("\n MultiD To 1d Array \n");
const multiArray = [
    [4, 5],
    [7, 8],
    [5, 6]
];
const flatArray = multiArray.flat();
console.log(flatArray); 
console.log("\n Object Chain \n");
const userWithAddress = {
    name: "Alex",
    address: { city: "Surat" }
};
const userWithoutAddress = {
    name: "Bob"
};
console.log(userWithAddress.address?.city);
console.log(userWithoutAddress.address?.city);
console.log("\n Foreach \n");
const fruits5 = ["Apple", "Banana", "Cherry"];
fruits5.forEach(item => {
    console.log(item);
});
console.log("\n callback hell \n");
function takeOrder(callback) {
    console.log("Order Taken");
    callback();
}
function processPayment(callback) {
    console.log("Payment Done");
    callback();
}
function generateBill() {
    console.log("Bill Generated");
}
takeOrder(() => {
    processPayment(() => {
        generateBill();
    });
});
console.log("\n Higher Order callback func \n")
const hello1 = () => {
    console.log("Hello HOF");
};

const runner1 = (action) => {
    action();
};

runner1(hello1);
console.log("\n setTimeout setInterval \n")
// setTimeout(() => {
//     console.log("Executed after 2 seconds");
// }, 2000);
// setInterval(() => {
//     console.log("Repeats every 1 second");
// }, 1000);
console.log("\n Promise \n");
const myPromise = new Promise((resolve, reject) => {
    let success = true;
    if (success) {
        resolve("Work Done Successfully");
    } else {
        reject("Work Failed");
    }
});
myPromise
    .then(result => console.log(result))
    .catch(error => console.error(error));
console.log("\n Async Await \n")
const getData = () => {
    return new Promise(resolve => {
        setTimeout(() => resolve("Data Loaded"), 2000);
    });
};
const showData = async () => {
    console.log("Loading started...");
    const result = await getData();
    console.log(result);
};
showData();
console.log("\n Script scope \n");
let appName = "My Zomato App";
function displayApp() {
    console.log(appName);
}
displayApp();
console.log(appName);
console.log("\n Debugger \n");
function calculate(price) {
    let tax = price * 0.18;
    debugger;
    let total = price + tax;
    return total;
}
let v=calculate(100);
console.log(v);
console.log("\n Arguments \n");
function showArgs() {
    console.log(arguments[0]);
    console.log(arguments[1]);
    console.log(arguments.length);
}
showArgs("Apple", "Banana");
console.log("\n Module \n");
import { addTwo, multiplyTwo } from "./math.js";
console.log(addTwo(10, 20));
console.log(multiplyTwo(10, 20));
console.log("\n this \n");
const person = {
    name: "John",
    greet: function() {
        console.log("Hello, I am " + this.name);
    }
};
person.greet();
console.log("\n Class & Obj \n");
class Car {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }

    showDetails() {
        console.log(this.brand + " runs at " + this.speed + " km/h");
    }
}

const myCar = new Car("Toyota", 120);
myCar.showDetails();
console.log("\n Inheritance \n");
class Animal {
    constructor(name) {
        this.name = name;
    }

    eat() {
        console.log(this.name + " is eating");
    }
}

class Dog extends Animal {
    bark() {
        console.log(this.name + " is barking");
    }
}

const myDog = new Dog("Tommy");
myDog.eat();
myDog.bark();

console.log("\n Fetch \n");
const fetchProducts = async () => {
    try {
        const response = await fetch("https://dummyjson.com/products");
        
        if (!response.ok) {
            throw new Error("Network error!");
        }

        const data = await response.json();
        
        console.log("--- PRODUCTS LIST ---");
        console.log(data.products);
    } catch (error) {
        console.log("--- ERROR OCCURRED ---");
        console.log(error.message);
    }
};
fetchProducts();
console.log("\n Object To Primitive \n");
const user6 = {
    name: "Alex",
    age: 25,
    [Symbol.toPrimitive](hint) {
        if (hint === "string") return this.name;
        if (hint === "number") return this.age;
        return this.age;
    }
};
console.log(String(user6)); 
console.log(+user6);        
console.log(user6 + 10);    

console.log("\n Objects freeze() & seal() \n");
const player = { name: "John", score: 50 };
Object.freeze(player);
// player.score = 100; 
// player.city = "Surat"; 
 console.log(player); 
const item = { type: "Book", price: 200 };
Object.seal(item);
// item.price = 250; 
// item.qty = 5; 
 console.log(item); 

 console.log("\n Export & Export Default \n");
 import userLogin, { appName2, getVersion } from './math.js';
console.log(appName2);
console.log(getVersion());
console.log(userLogin());

console.log("\n Scope \n");
const globalVar = "I am Global";
function checkGlobal() {
    console.log(globalVar);
}
checkGlobal();
console.log(globalVar);
function myFunction() {
    const localVar = "I am Local";
    console.log(localVar);
}
myFunction();
//console.log(localVar); 
{
    let blockVar = "I am Blocked";
    const blockConst = "Me Too";
    var notBlocked = "I can escape";
    console.log(blockVar);
}
console.log(notBlocked); 
//console.log(blockVar);   

console.log("\n For..in \n");
const user8 = { name: "Alex", age: 25, city: "Surat" };
for (const key in user8) {
    console.log(key + ": " + user8[key]);
}

console.log("\n For...of \n");
const colors9 = ["Red", "Green", "Blue"];
for (const color of colors9) {
    console.log(color);
}

const user9 = { name: "Alex", age: 25 };
for (const key in user9) {
    console.log(key);        
    console.log(user9[key]);  
}
const colors10 = ["Red", "Green", "Blue"];
for (const index in colors10) {
    console.log(index);          
    console.log(colors10[index]);  
}

console.log("\n Generators \n");
function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
}
const gen = numberGenerator();
console.log(gen.next().value); 
console.log(gen.next().value); 
console.log(gen.next().value); 

console.log("\n Decorators \n");
const logDecorator = (originalFunc) => {
    return (...args) => {
        console.log("Function started...");
        return originalFunc(...args);
    };
};
const sayHello = (name) => `Hello ${name}`;
const decoratedHello = logDecorator(sayHello);
console.log(decoratedHello("Alex"));

console.log("\n Observer Pattern \n");
class YoutubeChannel {
    constructor() {
        this.subscribers = [];
    }

    subscribe(fn) {
        this.subscribers.push(fn);
    }

    notify(videoTitle) {
        this.subscribers.forEach(sub => sub(videoTitle));
    }
}

const channel = new YoutubeChannel();
channel.subscribe(title => console.log("User 1 got notification for: " + title));
channel.subscribe(title => console.log("User 2 got notification for: " + title));
channel.notify("JS Core Concepts Tutorial");

console.log("\n IIFE \n");
(function() {
    console.log("IIFE Executed Immediately");
})();

console.log("\n NFE \n");
const userWelcome = function mySecretName(name) {
    if (name) {
        console.log("Welcome " + name);
    } else {
        mySecretName("Guest"); 
    }
};
userWelcome("Alex");
userWelcome(); 

console.log("\n Debouncing \n");
const debounce = (func, delay) => {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => func(...args), delay);
    };
};
const sendAPIRequest = () => console.log("API Requested!");
const processSearch = debounce(sendAPIRequest, 500);
processSearch();
processSearch();
processSearch();

console.log("\n Throatlling \n");
const throttle = (func, limit) => {
    let lastFunc;
    let lastRan;
    return (...args) => {
        if (!lastRan) {
            func(...args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(() => {
                if (Date.now() - lastRan >= limit) {
                    func(...args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
};
const triggerShot = () => console.log("Shot Fired!");
const processClick = throttle(triggerShot, 2000);
processClick(); 
processClick(); 

console.log("\n Memory Leak \n");
let data = { name: "Big Object Data..." };
const timerId = setInterval(() => {
    console.log(data);
}, 1000);
clearInterval(timerId);
data = null;

console.log("\n Async/await \n");
const downloadData = () => {
    return new Promise((resolve) => {
        setTimeout(() => resolve("Data Downloaded!"), 2000);
    });
};
const showOutput = async () => {
    console.log("Downloading started...");    
    const result = await downloadData();    
    console.log(result);
};
showOutput();

console.log("\n Promise Chaining \n");
const step11 = () => new Promise(resolve => setTimeout(() => resolve("Order Placed"), 1000));
const step21 = (msg) => new Promise(resolve => setTimeout(() => resolve(msg + " -> Payment Done"), 1000));
step11()
    .then(result1 => step21(result1))
    .then(result2 => console.log(result2));

console.log("\n Promice All \n");
const p1 = new Promise(resolve => setTimeout(() => resolve("Data 1"), 1000));
const p2 = new Promise(resolve => setTimeout(() => resolve("Data 2"), 2000));
const p3 = new Promise(resolve => setTimeout(() => resolve("Data 3"), 500));
Promise.all([p1, p2, p3])
    .then(results => console.log(results))
    .catch(error => console.error(error));

console.log("\n Promice Race \n");
const fast = new Promise(resolve => setTimeout(() => resolve("Fast Winner!"), 500));
const slow = new Promise(resolve => setTimeout(() => resolve("Slow Loser"), 2000));
Promise.race([fast, slow])
    .then(winner => console.log(winner))
    .catch(error => console.error(error));

console.log("\n Promise Methods \n");
const p101 = new Promise((resolve) => setTimeout(() => resolve("Success 1"), 1000));
const p201 = new Promise((_, reject) => setTimeout(() => reject("Failed 2"), 500));
const p301 = new Promise((resolve) => setTimeout(() => resolve("Success 3"), 1500));

Promise.allSettled([p101, p201, p301])
    .then(results => console.log(results));

Promise.any([p101, p201, p301])
    .then(winner => console.log(winner))
    .catch(error => console.error(error));

console.log("\n Object Methods \n");
const user25 = { name: "Alex", age: 25, city: "Surat" };
const allKeys = Object.keys(user25);
console.log(allKeys); 
const allValues = Object.values(user25);
console.log(allValues); 

console.log("\n Error Handling \n");
try {
  let player = { score: 50 };
  Object.freeze(player);
  player.score = 100;
} catch (error) {
  console.log("Error caught: " + error.message);
} finally {
  console.log("This will always run!");
}

console.log("\n Event Loop \n");
console.log("Start");
setTimeout(() => {
    console.log("Timeout (Macrotask)");
}, 0);
Promise.resolve().then(() => {
    console.log("Promise (Microtask)");
});
console.log("End");

console.log("\n Local storage \n");
if (typeof window !== "undefined") 
{
   localStorage.setItem("theme", "dark");
   localStorage.setItem("user", "Alex");
   const currentTheme = localStorage.getItem("theme");
   console.log(currentTheme); 
   localStorage.removeItem("user");
   localStorage.clear();

   sessionStorage.setItem("sessionToken", "XYZ123");
   const token = sessionStorage.getItem("sessionToken");
   console.log(token); 
   sessionStorage.removeItem("sessionToken");

   const player = { name: "Bob", score: 99 };
   localStorage.setItem("playerData", JSON.stringify(player));
   const savedPlayer = JSON.parse(localStorage.getItem("playerData"));
   console.log(savedPlayer.name); 

   
   console.log("\n QueryString \n");
   const currentURL = "https://example.com";
   const urlParams = new URLSearchParams(window.location.search);
   const productType = urlParams.get("product");
   console.log(productType); 
   const sortOrder = urlParams.get("sort");
   console.log(sortOrder); 
   document.cookie = "sessionId=token12345; path=/";
   const allCookies = document.cookie;
   console.log(allCookies); 
}


console.log("\n Object to Array \n");
const user55 = { name: "Alex", age: 25 };
const userArray = Object.entries(user55);
console.log(userArray);

console.log("\n Array to Object \n");
const arr = [ ["name", "Alex"], ["age", 25] ];
const backToObject = Object.fromEntries(arr);
console.log(backToObject);

console.log("\n Prototype Chain \n");
const animal = {
    eats: true,
    walk() {
        console.log("Animal walks");
    }
};
const dog = {
    barks: true,
    __proto__: animal
};
console.log(dog.barks); 
console.log(dog.eats);  
dog.walk();             

console.log("\n Prototype Property In Constructor \n");
function Player(name) {
    this.name = name;
}
Player.prototype.sayHello = function() {
    console.log("Hello, I am " + this.name);
};
const p131 = new Player("Alex");
const p215 = new Player("Bob");
p131.sayHello(); 
p215.sayHello(); 

//console.log("\n Strict \n");
//x25=10;
//console.log(x25);



