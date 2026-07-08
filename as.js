console.log("a")
setTimeout(() => {
    console.log("b")
    
}, 1000);
console.log("c")

function fet(callback)
{
    setTimeout(  ()  =>
    {
        console.log("data")
        callback()
    },2000)
    
}
function process()
{
    console.log("proce")
}
fet(process)

let myPromise =new Promise((resolve, reject)  =>
{
    let success=false
    if(success)
    {
        resolve("data")
    }
    else{
        reject("error")
    }
})
myPromise
.then (res => console.log(res))
.catch(err => console.log(err))

function fetdata()
{
    return new Promise(resolve =>
    {
        setTimeout (() =>
        {
            resolve ("data loaded")
        } ,2000)
    })
    
}
async function show()
{
    let res=await fetdata()
    console.log(res)
}
show()

function green (names,callback)
{
    console.log("hello"+names)
    callback()
}
function bye()
{
    console.log("good")
}
green("kalai",bye)

let p=new Promise(function(reslove,reject)
{
    reslove("hello")
})
p.then(function(result)
{
    console.log(result)
})

async function sh()
{
    let ress=await Promise.resolve("helloooooooo")
    console.log(ress)
}
sh()