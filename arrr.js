let a=20
console.log(a)

function welcome()
{
    console.log("hello")
}
welcome()
let message="global"

function demo()
{
    let message ="local"
    console.log(message)
}
demo()
console.log(message)

let aa=10
function outer()
{
    let b=20 //outer
    function inner()
    {
        console.log(aa+b)
    }
    inner()
}
outer()

if(true)
{
    let city="chennai"
    console.log(city)
}

//array

let numbers=[10,20,30,40]
console.log(numbers[1])
console.log(numbers.length)//4

//for loop
for(let i=0;i<=numbers.length;i++)//i=0 0<5 true
{
    console.log(numbers[i])//1 2
}
//h e l l o =10
//01234

//enhanced loop
for( let n of numbers)//value condition will not check
{
    console.log(n)
}

let mat=[
[1,2,3],
[4,5,6],
[7,8,9]

]
console.log(mat[0][0]) // []=row []col
console.log(mat[1][2])

//mixed array
let data=["hello",25,true,5000,"hello","hello","hello","go","welcome"]
console.log(data[1])

//replace
data[1]="mmmm"
console.log(data)

//push adding value at last
data.push("cal")
console.log(data)

//unshift adding value at first
data.unshift("orange")
console.log(data)

//pop //value removed at last
data.pop()
console.log(data)

//shift value removed at first
data.shift()
console.log(data)

console.log(data.indexOf("hello"))//first indexof

console.log(data.lastIndexOf("hello"))

//join
console.log(data.join("+"))

//concat
let d=[1,2]
let c=[3,4]
let e=d.concat(c)
console.log(e)

console.log(data.includes("hello"))

function ss()
{
    console.log("welcome")
}
ss()

let man=() =>
{
    console.log
}

let nums=[1,2,3]
let square=nums.map(n => n*n)
console.log(square)

//internal create new array values and store in a variable

//filter
let marks=[22,45,33,77]
let pass=marks.filter(m => m>=33)
console.log(pass)

//find
let ns=[10,20,30,40,50]
let res=ns.find(n => n>25)
console.log(res)

//splice

let numb=[10,20,30,40,50,60]
numb.splice(1,4)
console.log(numb)

//slice
let hh=[10,20,30,40,50,60]
let n=hh.slice(1,3)
console.log(n)

//a=10 b=20 a=20 b=10 swap

//sort
let na=[10,5,100]
na.sort((a,b) => b-a)
console.log(na)

//arrow function
 function add(a,b)
 {
    return a+b
 }
 console.log(add(5,3))

 let s=(c,d) => c+d
 console.log(s(10,25))

 let ms=(a,b) =>a*b
 console.log(ms(5,3))

 let sub=(a,b) =>a-b
console.log(sub(10,5))    

//for each
let sq=[40,50,60,10]
sq.forEach(n => console.log(n))

//arrow with no parameter
let tres=() =>console.log("hello")
tres()

//arrow
const users=[
    
       {name:"aaaa",id:101,age:55},
       {name:"bbbb",id:102,age:22},
       {name:"ccccc",id:103,age:88}
    
]
//push
users.push({name:"gggg",id:2222})
console.log(users)
//find
let u1=users.find(u => u.id=101)
console.log(u1)

//filter
let u2=users.filter(u => u.age >=55)
console.log(u2)



