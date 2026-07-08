//simple promise program
function greens()
{
    return Promise.resolve("success")
}
greens() .then (function(ress)
{
    console.log(ress)
})

// function test()
// {
//     return new Promise((reslove,reject) =>
//     {
//         reject ("error occurred")
//     }
    
// )
// }

async function example()
{
    let a=await Promise.resolve("hi")
    console.log(a)
}
example()


function delay()
{
    return new Promise(resolve =>
    {
        setTimeout( ()=>
        {
            resolve("done")
        },2000
        )
    }
    )
}

async function run()
{
    console.log("start")

    let done =  await delay()

    console.log(done)

    console.log("end")
}
run()

//reject

function exam()
{
    return new Promise ((reslove,reject) =>
    {
        reject("errors handle")
    }
)
}

async function worksheet()
{
    try{

 let mark= await exam()
 console.log(mark)
    }
    catch (error)
    {
console.log("perform",error)
    }
}
worksheet()
