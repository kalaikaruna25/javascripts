let a=10
console.log(a)

//function

function welcome()
{
    console.log("welcome to java script")
}
welcome()//funstion call
welcome()

//function parameter

function ad(a,b)
{
    console.log(a+b)
  
}
  ad(2,5)

  //function with return

  function mul(x,y)
  {
    return x*y
  }
  console.log(mul(4,3))


//   let result=mul(4,3)
//   console.log(result)

//arrow functions

const greet=()=> //arrow function
{
    console.log("hello")
}
greet()

//global function
let name="welcome"//global value

function showname()
{
    console.log(name)
}
showname()
showname()

//function scope

function test()
{
    let age=10
    console.log(age)
}
test()
test()

let an=10
let na="jj"

import {adding,subb} from'./funs.js'
console.log(adding(5,3))
console.log(subb(1,6))

//default export 

 export default function branch(name)
{
console.log(name)
}

import {na,user} from'./funs.js'
console.log(na)

let u=new user(22)
u.show()
