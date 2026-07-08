let pp=new Promise (function(resolve,reject)
{
    resolve("hello")
})

pp.then (function (res)// recives the print data
{
    console.log(res)
})

let rs=new Promise((resolve,reject) =>
{
    let ss=true
    if(ss)
    {
        resolve("data recived")
    }
    else{
        reject("error")
    }
})
rs
.then(rr=>console.log(rr))
.catch (er=>console.log(er))

//async=makes function to return promise
//await= wait for result
// api call (fetch data from server)
// file handling
//timer

async function dem()//java script automatically wraps inside a promise
{
    return "java script"
}
dem().then(rr=>console.log(rr))
//dem() return promise 
//then is used to handle resolve
//rr= it will contain "java script"

function get()
{
    return Promise.resolve("welcome to java script")
}
get().then(function(ress)
{
    console.log(ress)
})

//await
//it is used inside async function
// it waits for the promise to complete

async function show()// always return promise 
// allow to use of await
{
    let result=await Promise.resolve("hello all")// returns a promise
    console.log(result)
}
show() // pause the excution
      // wait until the promise is resloved

      function fetch()
      {
        return new Promise(resolve =>
        {
            setTimeout( ()=>
            {
            resolve("the promise is running")
        },2000)
        
      })
    }

    fetch().then(re=>{
        console.log(re)
      })

      //fetchdta is calling
      //promise create state  pending
      //settimeout (2sec)
      //promise is checked
      //then excute

      //reject

      function test()
      {
        return new Promise ((resolve,reject)=>
        {
            reject("error occured")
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
         try{
              let ress=await test()
         console.log(ress)
         }
         catch (error)
         {
             console.log("handled",error)
         }
     }
     demo()

    

    
      