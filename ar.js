//single dimension 
let numbers = [10, 20, 30, 40];

console.log(numbers[0]);
console.log(numbers[1]);
console.log(numbers[2]);

// 2 dimension array

let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log(matrix[0][0]);
console.log(matrix[1][2]);

//array of object
let students = [
    {name: "Ravi", marks: 80},
    {name: "Arun", marks: 90},
    {name: "Priya", marks: 85}
];

console.log(students[0].name);
console.log(students[1].marks);

//mixed array

let data = ["Ravi", 25, true, 5000];

console.log(data[0]);
console.log(data[2]);

//object

let person = {
    name: "Ravi",
    age: 25,
    city: "Chennai"
};

console.log(person);

//object properties

let student = {
    name: "Arun",
    marks: 90,
    grade: "A"
};

console.log(student.name);
console.log(student.marks);

//bracket notations
let car = {
    brand: "Toyota",
    model: "Innova",
    color: "White"
};

console.log(car["brand"]);
console.log(car["color"]);

//adding new value to object

let employee = {
    name: "Rahul",
    salary: 30000
};

employee.city = "Chennai";

console.log(employee);

//delete the product

let product = {
    name: "Laptop",
    price: 50000,
    brand: "Dell"
};

delete product.brand;

console.log(product);

//object with functions
let calculator = {
    a: 10,
    b: 5,

    add: function() {
        return this.a + this.b;
    },

    sub: function() {
        return this.a - this.b;
    }
};

console.log(calculator.add());
console.log(calculator.sub());

let matri = [ [1,2,3], [4,5,6], [7,8,9] ];

for (let i = 0; i < matri.length; i++) {
    let row = "";
    for (let j = 0; j < matri[i].length; j++) {
        row += matri[i][j] + " ";
    }
    console.log(row);
}