class car{ //class name
    start() //method name
    {
        console.log("hello")
    }
}
// 

class dog 
{
    eat()
    {
        console.log("eating")
    }
}
let cc=new dog()
cc.eat()
//cc.start()
let c1=new car() //c1 in object name
 c1.start()

 function getdata()
 {
    return Promise.resolve("hello")
 }
 async function show()
 {
    let resul = await getdata()
    console.log(resul)
 }
 show()

 async function demo()
 {
    return "hello"
 }
 demo().then(result=>console.log(result))

 function fetchd()
 {
    return new Promise(reslove => 
    {
        setTimeout (() =>{
            
        reslove ("data load")
        },2000)
    })
    
}
fetchd().then(re =>{
    console.log(re)
})

async function sho()
{
    let r=await fetchd()
    console.log(r)

}
sho()

async function  sh()
{
    let rr=await Promise.resolve("wel")
    console.log(rr)
}
sh()

function get()
{
    return Promise.resolve("hhh")
}
get().then(function (res)
{
    console.log(res)
})

//  function test() {
//      return new Promise((resolve, reject) => {
//          reject("Error occurred");
//      });
//  }

//  async function demo() {
//      let result = await test();  // ❌ error here
//      console.log(result);
//  }

//  demo();

// async function demo() {
//     try {
//         let result = await test();
//         console.log(result);
//     } catch (error) {
//         console.log("Handled:", error);
//     }
// }

// demo();

function test()
{
    return new Promise((reslove,reject) =>
    {
        reject ("error oc")
    })

}
async function demo()
{
    let ress=await test()
    console.log(ress)
}
demo()

async function demo()
{
try
{
let res= await test()
console.log(res)
}
catch (error)
{
    console.log("hab")
}
}
demo()
