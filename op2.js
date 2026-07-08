//export ={}

// import {pay,wayy} from './op1.js'

// console.log(pay(5,3))

// console.log(wayy(5,3))


//export class and variable

// import {name,users} from'./op1.js'

// console.log(name)

// let u=new users(22)


//default import

// import white from './op1.js'
// white(" welcome")


// import login from './op1.js'

// login("hello")


//mixed export and default export

// import message ,{ values,square}  from './op1.js'
// message()
// console.log(values)

// console.log(square(4))

//rename import (as keyword)

// change the name

import { useCallback } from 'react'
import {go as went, jumping as walking}  from './op1.js'

went()
walking()

//template

//Es6 features

let n="playwright"

console.log(`hello${n}`)

//spread operator

let ar1=[1,2]

let ar2=[...ar1,3,4]

console.log(ar2)

let person={
    name:"ram",
    age:55

}
//console.log(person.name)

let{name,age}=person

console.log(name,age)

//rest operator

function sums(...numb)
{
    return numb.reduce((a,b)=> a+b)
}
console.log(sums(1,2,3)) //1+2=3 3+3=6


//set timeout 

console.log("a")

setTimeout (  () =>
{
    console.log("B")
},2000)

console.log("c")









