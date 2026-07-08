let ns:string="ravi"
let ag:number=22
let isbo:boolean=true
console.log(ns)


//function
function ads(a :number,b:number)
{
    return a+b
}
console.log(ads(10,10))

function adds(a :number,b:number)
{
    return a*b
}
console.log(ads(20,10))

//array
let mm:number []=[10,20,50,40,50]
console.log(mm)

//enhanced loop
for (let m of mm)
{
    console.log(m)
}

//object

let stts :{id:number,na:string,city:string} ={
    id:22,
    na:"llll",
    city:"chennai"


}
console.log(stts.id)//22
console.log(stts.na)//lll
console.log(stts.city)//city
//console.log(stts.[keys])

// let valu=object.values(stts)
// console.log(valu)

// object.values(stts).forEach(value =>
// {
//     console.log(value)
// }
// )

//inheritance

class person
{
    nss:string //local value
    constructor(nss:string)
    {
this.nss=nss
    }
    grow()
    {
        console.log("hello"+this.nss)
    }

}
let ps=new person("nagarani")
ps.grow()

//union  type
let ids:number |string 
ids=101
console.log(ids)
ids="welcome"
console.log(ids)

//function example

function logi(username:string,password:number):string

{
    return "all "+username+" "+password
}
console.log(logi("typescript",123))


//interface

interface student
{
    ns:string,
    agg:number
}

let ss:student={
    ns:"scholl",
    agg:45
}
console.log(ss)

let r=Number("5")+2
console.log(r)

Number()
parseInt()
parseFloat()

let x="25.6"

console.log(Number(x))
console.log(parseInt(x))
console.log(parseFloat(x))

let num=100
console.log(String(num))
console.log(num.toString())
console.log(typeof num)

function gr(name:string,aa?:number)
{
console.log(name,aa)
}
gr("nnn",22)


function s(...nu:number[]):number
{
    return nu.reduce((a,b)=>a+b,0)
}
console.log(s(1,2,3,4))

const mu=(a:Number,b:number):number=> a*b
console.log(mu(4,5))

function display(value :string):void

function display(value :Number):void

function display(value :any):void

{
    console.log(value)
}
display("hello")
    display(100)
    display(22)

function errormsg():never{
    throw new Error("something")
    
}
//errormsg()

try {
    errormsg()
} catch (e) {
    console.log("Error handled:", e.message)
}

function process (num:number,callback:(x:number)=>number)
{
    return callback(num)
}
let re=process(5,(x)=>x*2)
console.log(re)


// function identity<t>(value:t):t{
//     return value
// }
// console.log(identity<number>(10))
// console.log(identity<string>("hello"))

async function get():Promise<string>
{
    return "dta"
}
get().then(res=>console.log(res))

async function main()
{
    const res=await get()
    console.log(res)
}
main()

// enum Dir
// {
//     up,
//     down

// }
// let move:Dir=Dir.up
// console.log(move)

enum Dir {
    up,
    down
}

let move: Dir = Dir.up
console.log(move)

