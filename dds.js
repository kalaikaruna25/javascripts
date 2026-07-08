//settimeout

console.log("A")

setTimeout (  () =>
{
    console.log("b")
},2000)
console.log("c")

//print a
//start timer(background)
//print c
//after 2 seconds print b

//callback

function trap(name,callback)
{
    console.log("hello"+name)
    callback() //function calling
}
function saybye()
{
    console.log("good bye")
}
trap("kalai",saybye)//calling function with callback


function add(a,b,callback)
{
    let result=a+b
    callback(result)
}
function display(result)
{
    console.log("result"+result)
}
add(5,3,display)

function fetchdata(callback)
{
    setTimeout( () =>
    {
        console.log("data fetching")
        callback()
    },2000)
}
function process()
{
    console.log("process data")
}
fetchdata(process)

// call function(process)
//start timer 2 sec
//wait
//print data fetching
//call process data
//print process

//promise

let p=new Promise(function(resolve,reject)
{
resolve("hello promise")
})
p.then(function(result)
{
    console.log(result)
})

//promise has resolve and reject
//resolve use then when the condition is true 
//reject use catch when the condition is error

let mypro=new Promise((resolve,reject)=>
{

let success=false

    if(success)
    {
        resolve("data received")
    }
    else
    {
        reject("error occured")
    }
    })
    mypro
    .then( res=>console.log(res))
    .catch(err=>console.log(err))

    // Create employee object
let employee = {
    id: 101,
    name: "Ravi",
    salary: 30000
};

// Increase salary by 5000
employee.salary += 5000;

// Print updated object
console.log(employee);
