function greet(name, callback) {
    console.log("Hello " + name);
    callback(); // calling callback function
}

function message() {
    console.log("Welcome!");
}

greet("Karuna", message);


function add(a,b,callback)
{
    let result=a+b
    callback(result)
}
function display(result)
{
    console.log(result)
}
add(5,3,display)

//promise resolve  -> then

let p=new Promise (function (resolve,reject)

{
    resolve("hello")
}
)
p.then(function(r)
{
    console.log(r)
})

//promise 2

function getdata()
{
    return Promise.resolve("java sript program")
}
getdata().then (function (rr)
{
    console.log(rr)
})

//async =make function return promise

//await = wait for result
// await is used inside async function 
//it wait for the promise to complete

 async function show()
{
    let res=await Promise.resolve("welcome all")
    console.log(res)
}
show()

function fet()
{
    return new Promise(reslove =>
    {
        setTimeout ( () =>
        {
reslove("data loaded")
        },2000)
    }
    )
}

async function fedata()
{
    let dd=await fet()
    console.log(dd) 
}

fedata()

//reject 

function test()
{
    return new Promise((resolve,reject) =>
    {
        reject ("error occured")
    }
)
}

 async function demo()
{
    try{
let ss=await test()
console.log(ss)
}
catch (error)
{
    console.log("handled",error)
}
}
demo()

function test1()
{
    return new Promise((resolve,reject) =>
    {
        let a=10
        let b=20
        if(a+b==30)
        {
            resolve("success")
        }   
}
}