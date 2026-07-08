// import {na,user} from'./new1.js'
// console.log(na)

// let u=new user(22)
// u.show()

import message,{pi,sq} from './new1.js'

message()
console.log(pi)
console.log(sq(4))

//as name

import {bank as sum,banking as max}  from './new1.js'
console.log(sum(10,10))
console.log(max(10,5))

//set time out
console.log("a")

setTimeout( ()=>
{
    console.log("b")
},1000
)

console.log("c")

//call back function

function fetchdata(callback)
{
    setTimeout( () =>
    {
        console.log("data fetched")
  callback()

    },1000
)
}

function processdata()
{
    console.log("processing data")
}
fetchdata(processdata)


function greet(name, callback) {
    console.log("Hello " + name);
    callback(); // calling callback function
}

function message() {
    console.log("Welcome!");
}

greet("Karuna", message);



