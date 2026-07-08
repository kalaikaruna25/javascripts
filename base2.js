let a = 10;
let b = 5;
// arthematic operators
console.log(a + b); // 15
console.log(a % b); // 0
console.log(a ** 2); // 100
console.log(a*2)//20
console.log(a/b)//2

//assignment operators
let x = 10;
x += 5;
console.log(x); //15
x-=5;
console.log(x); //10
x/=5
console.log(x); //2
x*=5
console.log(x); // 15

//assignament operators
// Assignment Operators Example

let num = 10;

console.log("Initial value:", num);

// += operator (Add and assign)
num += 5;     // num = num + 5
console.log("After += 5 :", num);

// -= operator (Subtract and assign)
num -= 3;     // num = num - 3
console.log("After -= 3 :", num);

// *= operator (Multiply and assign)
num *= 2;     // num = num * 2
console.log("After *= 2 :", num);

// /= operator (Divide and assign)
num /= 4;     // num = num / 4
console.log("After /= 4 :", num);

// %= operator (Modulus and assign)
num %= 3;     // num = num % 3
console.log("After %= 3 :", num);

console.log(5 == "5");  // true
console.log(5 === "5");

//logical operators
let age = 20;

if(age > 18 && age < 60){
    console.log("Eligible");
}

// incerement
let i = 5;
i++; // increment
i--; // decrement
console.log(i);

//if
let marks = 70;

if(marks >= 50){
    console.log("Pass");
}

// if else
let number = 9;

if(number % 2 === 0){
    console.log("Even");
}else{
    console.log("Odd");
}

//else if
let score = 85;

if(score >= 90){
    console.log("Grade A");
}
else if(score >= 75){
    console.log("Grade B");
}
else{
    console.log("Grade C");
}

//switch statement
let day = 2;

switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("Invalid");
}

//nested if
let markss = 75;

if (markss >= 35) {
    console.log("Pass");

    if (markss >= 75) {
        console.log("Distinction");
    }
} else {
    console.log("Fail");
}