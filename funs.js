//function

function welcome()
{
    console.log("welcome to java")
}
welcome()
welcome()
welcome()

//function with parameter

let v=20 //global

function add(a,b)//parameter  //local variable
{
console.log(a+b)
}
add(1,2)

//function with return type
function mul(x,y)
{
    return x*y
}
console.log(mul(10,10))

let result=mul(1,3)
console.log(result)

/global 

let name="deva"

function showname()
{
    console.log(name)
}
showname()

//function scope

function test()
{
    let age=20
    console.log(age)
}
test()
console.log(name)

//block scope

if(true)
{
    let city="chennai"
    console.log(city)
}
  //console.log(city)

  //global and local 

  let message="global"

  function demo()
  {
    let message="local"
    console.log(message)
  }
  demo()
  console.log(message)

  //chain scope

  let a=10

  function outer()
  {
    let b=20
    function inner()
    {
        console.log(a+b)
    }
    inner()
  }
  outer()

  //object

  let person={
    name:"deva",
    city:"chennai"

  }
  console.log(person.name)
  console.log(person.city)

  //bracket notation
  console.log(person["name"])//[]keys ,name=key

  //adding new value
  person.age=55
  console.log(person)

  //delete
   delete person.age
   console.log(person)

   //function with object

   let user= //object
   {
    name:"monika",
    tree:function()
    {
        console.log(this.name)
    }
   }
   user.tree()

   //object with two functions

   let cal={
    a:20,
    b:5,
    add:function()
    {
        return this.a+this.b
    },
    sub:function()
    {
        return this.a-this.b
    }
   }
   console.log(cal.add())
   console.log(cal.sub())

   //array
    let mark=[10,20,30,40]// single dimension
    console.log(mark)

    console.log(mark[1])

    //2 dimensional array [row][col]
    let mat=[
    //co 0 1 2    
        [1,2,3],//row =0
        [4,5,6],//row =1
        [7,8,9]//row=2
 ]
console.log(mat[2][1])

//array of object
let student=[
    {name:"ravi",mark:40},//0
    {name:"arun",mark:45},//1
    {name:"dev",mark:88},//2

    
]
console.log(student[2].name)
console.log(student[1].mark)

//mixed array

let data=["hello",55,true,10.2,10.2,10.2]
console.log(data[0])

//unsing new array
let nu=new Array(10,20,30)
console.log(nu)

//length
console.log(data.length)

//boolean
let status=[true,false,true,false]
console.log(status)

//for loop
for(let i=0;i<data.length;i++)
{
    console.log(data[i])
}

//replace
console.log(data)
console.log(data[1])
data[1]="java script"
console.log(data)

//push adding value at last
data.push("java")
console.log(data)

//unspift adding value at first
data.unshift("selenium")
console.log(data)

//pop remove value last
data.pop()
console.log(data)

//shift removes value at first
data.shift()
console.log(data)

//for each
data.forEach(function(item)
{
    console.log(item)
})

//indexof
console.log(data.indexOf(10.2))

//lastindexof
console.log(data.lastIndexOf(10.2))

//include
console.log(data.includes("hello"))
console.log(data)

//splice
let num=[10,20,30,40,50,55]

num.splice(1,4)

console.log(num)

//slice
let n=num.slice(1,3)
console.log(n)

//concat

let d=[1,2,5,4,6]

let c=[5,4]

let s=d.concat(c)
console.log(s)

//join

console.log(d.join("#"))

//function

function park(a,b)
{
return a+b
}
console.log(park(1,2))

let ss=(a,b) => a+b
console.log(ss(10,10))

//for each arrow function
d.forEach (n => console.log(n))

//arrow function
let hi =() => console.log("kk")
hi()

//parameter
let sq= n => n*n
console.log(sq(4))

//map

let ns=[10,20,33,40]

let sss=ns.map(n=>n*n)
console.log(sss)

//filter

// let pass=ns.filter(m => m>20)
// console.log(pass)//33,40,50

//sort
//ascending(a-b)
//descending(b-a)
ns.sort((a,b)=> a-b)
console.log(ns)

ns.sort((a,b)=> b-a)
console.log("desecnding",ns)

//find takeing  last greater value
let pass=ns.find(m => m>20)
console.log(pass)

//delete
let fruits = ["apple", "mango", "orange", "banana"];

const deleteFruit = (fruitName) => {
    return fruits.filter(fruit => fruit !== fruitName);
};

let result1 = deleteFruit("mango");

console.log(result1);

//oops

//inheritance

class animal
{

    eat()
    {
        console.log("eating")
    }
    //syntax class name object name=new class name
 
}
let cc=new animal()
cc.eat() 

//constructor

class stut{
    constructor()
    {
        console.log("present")
    }
}
let dd=new stut()

class pa
{

fatherproperty()
{
    console.log("father property")
}

}
class chil extends pa
{
    chilproperty()
    {
        console.log("child")
    }
}
let ch=new chil()
ch.chilproperty()
ch.fatherproperty()

//super keyword

class per
{
    constructor(name)
    {
        this.name=name
    }
}

class boy extends per
{
    constructor(name,age)
    {
        super(name)
        this.age=age
    }
    show()
    {
        console.log(this.name,this.age)
    }
}
let sd=new boy("kk",22)
sd.show()

//super keyword

class forest
{
    lion()
    {
        console.log("lion ")
    }
}
class ride extends forest
{
    tiger()
    {
        super.lion()
        console.log("treing")
    }
}
let hh=new ride()
hh.tiger()

//constructor

class schl
{
    constructor()
    {
        console.log(" first class")
    }
}
let kk=new schl()

//constructor with parameter

class clg
{
    constructor(name,age)
    {
        this.name=name
        this.age=age
        
    }
    bus()
    {
        console.log(this.name,this.age)
    }
}
let oo=new clg("deva",55)
oo.bus()

//access                        #(private)            _(protected)
//access outside                 not allowed             allowed
//access in child                not directly            allowed

//#private
// class bank
// {
//    #balance=100
// }
// let b=new bank()
//console.log(b.#balance)

class bank{
    #balance
    constructor(balance)
    {
        this.#balance=balance
    }
    getbalance()
    {
        return this.#balance
    }
}
let nn=new bank(444)
console.log(nn.getbalance())

//_protected

class girl
{
    constructor(name)
    {

    
    this._name=name
    }
}
let ps=new girl("deva")
console.log(ps._name)

//parent class and child class protected

class baby
{
    constructor(name)
    {
        this._name=name
    }
}

class emp extends baby
{
    display()
    {
        console.log(this._name)
    }
}
let e=new emp("java script")
e.display()

//abstraction
//does not have a direct abstract keyword like java

class atm
{
    withdrraw(ammount)
    {
        console.log("withdraw",ammount)
    }
}
let aa=new atm()
aa.withdrraw(555)

//private method

// class fan
// {
//     turnon() //public method
//     {
//         this.#rotate() //private method
//         {
//             console.log("fan is on")
//         }
//         #rotate()
//         {
//             console.log("motor  is rotating")
//         }
//     }
// }
// let f=new fan()
// f.turnon()


class Fan {

    turnon() { // public method
        this.#rotate(); // calling private method
        console.log("fan is on");
    }

    #rotate() { // private method
        console.log("motor is rotating");
    }
}

let f = new Fan();
f.turnon();

//java script modules
// import ,export
//import =to send the code
//export =to use code 

//function
 export function adding(a,b)
{
    return a+b
}

export function subb(e,d)
{
    return e-d
}

import branch from './ff.js'
branch("deva")

//global value in export

export const na="java script"  // global value

export class user{
    constructor(age)
    {
        this.age=age
    }
    show()
    {
        console.log(this.age)
    }
}