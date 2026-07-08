//callback function

function wakeup(name,callback)
{
    console.log(" 8 o clock"+name)

    callback()
   
}

//wakeup("monday")

function saybye()
{
    console.log("9 o clock")
}
wakeup("callback is performed",saybye)

//callback example 2
function add(a,b,callback)
{
    let result =a+b
    callback(result)
}


function display(result)
{
    console.log("displaying"+"  "+result)
}
add(5,3,display)

//callback and settimeout

// function fetchdata(callback)
// {
//     setTimeout( ()=>
//     {
//         console.log("data fetched")

//         callback()
//     },2000
//     )
// }

// function processdata()
// {
//     console.log("processing")
// }

// fetchdata(processdata)


// promise 
//resolve and reject
// resolve have use (then)
//reject have use (catch)

//promise resolve
function getdata()
{
    return Promise.resolve("hello")
}
//console.log(getdata())
getdata().then(function (result)
 {
     console.log(result)
 }
 )

// //variable in promise

// let p=new Promise (function (resolve)
// {
//     resolve("pass promise")
// }
// )
// p.then(function(res)
// {
//     console.log(res)
// })

// //setTimeout in promise

// function fit()
// {
//     return new Promise(resolve =>
//     {
//         setTimeout ( () =>
//         {
// resolve ("data loaded")
//         },2000)

//     }

//     )
// }
// fit().then (res =>
// {
// console.log(res)
// })


// //async = makes function return promise
// //await = wait for result

async function show()
 {
     let resu= await Promise.resolve("hello we r working")
     console.log(resu)
 }
 show()

// // example 2

 function getdatas()
 {
     return Promise.resolve("async")
 }

 async function showdatas()
 {
     let ree= await getdatas()
     console.log(ree)
 }
 showdatas()

// //set timeout function in promise

// function fetching()
// {
//     return new Promise(resolve=>
//     {
//         setTimeout ( ()=>
//         {
//             resolve("data fetching ")
//         },2000
//         )
//     }

//     )
// }

// async function showing()
// {
//     let rr=await fetching()
//     console.log(rr)
// }
// showing()


// //reject =catch

// function test()
// {
//     return new Promise((resolve,reject)=>
//     {
//         reject ("error occured")
//     }

//     )
// }

// async function demos()

// {
//     try{
//         let tt=await test()
//  console.log(tt)

//     }
//     catch (error)
//     {
//         console.log ("handled ",error)
//     }
 
// }
// demos()

// //try 
// //catch

// //crud in object
// //c=create
// //r=read
// //u=update
// //d=delete

// let us={
//     name:"hhhh",
//     age:55,
    
// }


// //create
// us.city="chennai"
// console.log(us)

// //read
// console.log(us.name)

// //update
// us.age=30
// console.log(us.age)

// //delete
// delete us.city
// console.log(us)

// //delete in arrow function

// const re=(arr,val)=> arr.filter(x=>x!==val)

// let nu=[1,2,3,2]
// console.log(re(nu,2))

