//simple function

function hello()
{
    console.log("welcome")
}
hello()

//function parameter

function ads(a,b)
{
    console.log(a+b)
}
ads(10,5)

//function with return
function mul(x,y)
{
    return x*y
}
//console.log(mul(10,5))

let result=mul(4,3)
console.log(result)

//arrow function

const green = () =>
{
    console.log("java script")
}
green()

//global

let na="java script" //global

function show()
{
    console.log(na)
}
show()

//local
function test()
{
    let age=20
    console.log(age)
}
test()

//this is use to take current value of object

let use={  //use =object
   name:"java",    //name=key  java=value
   city :"chennai",
   gray()  //method
   {
    console.log("hello"+this.name)  // this=to take object current value
   }

}
use.gray()
//console.log(name)

//block scope

if(true)
{
    let play ="chennai"
    console.log(play)
}

//function scope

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

//call function
//immediately allow to pass argument one by one

//syntax
//functionname.call(object,arg1,arg2)

// let user={   //user=object
//     na:"deva"
// }
// function grow(age)
// {
//     console.log("hello"+this.na+age)
// }
// grow.call(user,20)

//apply
// its is similar to call but arrgument are passed as an array

//syntax
//functionname.apply(object,[arg1,arg2])

// let user={   //user=object
//     na:"deva"
// }
// function grow(age)
// {
//     console.log("hello"+this.na+age)
// }
// grow.apply(user,[20])

//bind
//does not excute the function immediately it return a new function with this fixed
//let newfunction=functioname.bind(object)

let user={   //user=object
    na:"deva"
}
function grow(age)
{
    console.log("hello"+this.na+age)
}
let newfun=grow.bind(user,20)
newfun()



