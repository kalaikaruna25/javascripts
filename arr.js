//parameter function
function ad(a,b)
{
    return a+b
}
console.log(ad(5,6))

//arrow function
let ss=(c,d) => c+d
console.log(ss(5,6))

//map
let num=[1,2,3]

let sq= num.map(n => n*n) //n=1  1x1=1 //n=2 2x2=4 
console.log(sq)

//filter
let marks=[35,44,55,80]

let pass=marks.filter( m => m >=50)// 35>50 44>50 55>50 true  80>50 true
console.log(pass)

//find
let mark=[35,44,55,80]

let pas=mark.find( m => m >=50)// 35>50 44>50 55>50 true  80>50 true
console.log(pas)

//reduce

let number=[10,20,30]
let sum=number.reduce((total,n) => total+n,1)
console.log(sum)

//step    total   n    total+n    new
// 1       0      10   0+10       10
//2        10     20   10+20      30
//3        30     30    30+30     60

let numbe=[10,20,30]
let su=numbe.reduce (function (total,n)
{
    return total +n
} ,0)
console.log(su)

let fruits = ["Apple", "Banana", "Orange"];
console.log(fruits)

//for loop
for (let i = 0; i < fruits.length; i++) 
{
  console.log(fruits[i]);
}

//enhanced loop
for (let bask of fruits) 
{
  console.log(bask);
}

//sort
let numbers = [10, 5, 100];
numbers.sort((a, b) => b -a);// 10-5=5 
console.log(numbers)


