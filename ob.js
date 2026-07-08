let a=10

//object

let person ={
    name:"kalai",
    age:35,
    city:"chennai"
}

console.log(person)

//object properties

let student={
    name:"arun",
    mark:90,
    grade:'a'
}
console.log(student.name)
console.log(student.mark)
 
//object bracket notations

let car={
    brand: "bmw",
    price: 500000,
    color: "black"
}
console.log(car["brand"])
//add key in a object
car.city="chennai"
console.log(car)

//delete the product

delete car.price
console.log(car)

//object with functions

let user={
    na:"kumar",

    grow : function ()  //function method
    {
        console.log("hello"+this.na)
    }

}
console.log(user)
user.grow()
user.grow()

// 2 functions

let calculator={
    a:10,
    b:5,
    add : function()
    {
       return this.a+this.b //10+5=15
    },
  sub :function()
  {
    return this.a-this.b//10-5=5
  }

}
console.log(calculator)
console.log(calculator.add())
console.log(calculator.sub())

//array
//single dimensional 
let number=[10,20,30,40]
console.log(number[1])

// 2 dimensional array

let matrix=[
[1,2,3],
[4,5,6],
[7,8,9]
]
//console.log(matrix)
console.log(matrix[0][0])//1
console.log(matrix[2][1])

//mixed array
let data=["hello",25,true,5000]
console.log(data[1])

//array of object
let stu=[

{   nam:"ani", mark:80},
{   nam:"arun",mark:90}
]
console.log(stu[0].nam)
console.log(stu[1].mark)



//Array Methods

//Method 2: Using new Array()
	let numbers = new Array(10, 20, 30);
    console.log(numbers)

//length of array
let fruit = ["Apple", "Banana", "Orange"];
console.log(fruit.length); // 3
//boolean
let status = [true, false, true];
console.log(status)
//replace
let frui= ["Apple", "Banana"];
console.log(frui[1]); // Banana

frui[1] = "Mango";
console.log(frui); // ["Apple", "Mango"]
//push
frui.push("Banana");//adding banna at last
console.log(frui);
//unshift value add at first
frui.unshift("orange");
 console.log(frui)
// //pop remove at last
 frui.pop()
 console.log(frui)
// //shift remove at first
 frui.shift()
 console.log(frui)

// //for loop
// let fruis = ["Apple", "Banana", "Orange"];

for (let i = 0; i < frui.length; i++) 
 {
   console.log(frui[i]);
 }

// //loop
//  for (let fruis of fruits) 
//  {
//        console.log(fruis);
//  }

// //for each
let fruits = ['Apple', 'Banana', 'Orange','Mango', 'Grapes'];
fruits.forEach(function(item) 
 {
   console.log("new",item);
 }
 );
// //indexof
//  let fr = ["Apple", "Banana"];
//  console.log(fr.indexOf("Banana")); 

// //includes
// fr.includes("App"); // true
// console.log(fr)

let fr = ["Apple", "Banana","mango"];

console.log(fr.includes("Apple")); 
console.log(fr);

// // slice original value will not change
 let newFruits = fr.slice(1, 3);
 console.log(newFruits);

// // original array
 console.log(fr);

// //splice change the original value
 let numbs= [10, 20, 30, 40,50,60];
 numbs.splice(1, 4);
 console.log(numbs); // [10, 40]

// //concat()
// let d = [1, 2];
// let b = [3, 4];
// let c = d.concat(b);
// console.log(c)

// //join()
// let fru = ["Apple", "Banana"];
// console.log(fru .join(", "));

// //map() – Transform data
 let num= [1, 2, 3];
 let squares = num.map(n => n * n);
console.log(squares)

// //filter() – Filter data
 let marks = [35, 80, 45, 90];
 let pass = marks.filter(m => m >= 50);
 console.log(pass)

// //reduce() – Single value result
 let numm = [10, 20, 30];
 let sum = numm.reduce((total, n) => total + n, 0);
 console.log(sum)

// //find() – First matching value
// let markk= [30, 60, 90];
// let result = markk.find(m => m > 50);
// console.log(result)












