//ES6 features
let as=55
//arrow function

const  mm  =(x,y) => x*y
console.log(mm(5,5))

//template 
let ss="welcome"
console.log(`hello all ${ss}`)//("hello all"+ss) ("hello all",ss)

let perform={mem :"ravi",id:66}

//console.log(perform)

   let{mem,id}=perform

  console.log(mem,id)// let mem=perform.mem

console.log(perform.mem)

//spread operator

let arr1=[1,2]

let arr2=[...arr1,3,4]  //[1,2,3,4]

console.log(arr2)

//function

function sums(...nums) //[1,2,3] //1+2=3 3+3=6
{
    return nums.reduce((a,b)  => (a+b))
}
console.log(sums(1,2,3))


//oops

class working
{
    constructor(staff)
    {
        this.staff=staff
       // console.log(staff)
    }
}
let p1=new working("test")
console.log(p1)

//settime out

console.log("a")
setTimeout ( () =>
{
    console.log("b")
} ,4000)

console.log("c")

//callback
function grow(np,callback)
{
    console.log(np)
    callback()
}
function saybye()  // saybye()
{
    console.log("bye")
}

function saywelcome()
{
    console.log("welcome")
}

grow("school",saybye)
//console.log(grow())

grow("school",saywelcome,saybye)


function adding(a,b,callback)
{
    let res=a+b
    callback(res)
}

function display(res)
{
    console.log(res)
}
adding(5,3,display)

//callback function

function fetdata(callback)
{
setTimeout (  () =>
{
    console.log("data fetched")
    callback()
},2000)
}
function process()
{
    console.log("processing data")
}
fetdata(process)

//steps
//call fetch data
// start time 2secs
// wait
//print data fetched
//processing data 


//promise

let p=new Promise(function(resolve,reject)
{
resolve ("hello promise")
})
p.then (function(res)// res have hello promise
{
    console.log(res)
})
//promise - resolve u have to use then 
// reject - catch  have to assign varaibale

//
function getting()
{
    return Promise.resolve("welcome all to java script")
}
getting().then (function (ress)
{
    console.log(ress)
}
)

let mywork= new Promise ((resolve,reject) =>
{
    let success=false
    if(success)
    {
        resolve ("data on load") //then
    }
    else{
        reject ("error occured") //catch
    }
}

)
mywork
.then (results=>console.log(results))
.catch(error => console.log(error))


function fetching()
{
    return new Promise (reslove =>
    {
        setTimeout ( () =>
        {
            reslove ("data loading in promise")
        },5000)
    }

    )
}

fetching () .then (load =>
{
    console.log(load)
}
)

//async

//async=makes  function return promise
//await = waits for result

//async is used before a function ,it always return a promise

async function data()
{
    return "playwright class "
}
data() .then (ress => console.log (ress))



function show<T>(value: T): T {
    return value;
}

console.log(show("Hello")); // string
    

    





  

