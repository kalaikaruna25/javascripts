
//simple function
function welcome() {
    console.log("Welcome to JavaScript");
}

welcome();   // function call

//function parameter

function add(a, b) {
    console.log(a + b);
}

add(10, 5);

//function with return
function multiply(x, y) {
    return x * y;
}

let result = multiply(4, 3);
console.log(result);

//arrow function

const greet = () => {
    console.log("Hello");
};

greet();

//global scope
let name = "Deva";

function showName() {
    console.log(name);
}

showName();

//function scope

function test() {
    let age = 20;
    console.log(age);
}

test();
test()
//console.log(age); // Error


//block scope

if (true) {
    let city = "Chennai";
    console.log(city);
}


//console.log(city); // Error

//functional scope

let message = "Global";

function demo() {
    let message = "Local";
    console.log(message);
}

demo();
console.log(message);

//scope chain
let a = 5;

function outer() {
    let b = 10;

    function inner() {
        console.log(a + b);
    }

    inner();
}

outer();