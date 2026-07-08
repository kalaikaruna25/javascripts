//console.log(add(10, "5"));

function add(a: number, b: number): number 
{
    return a + b;
}
console.log(add(10, 5));

function login(username: string, password: number): string {
    return "Welcome " + username;
}

console.log(login("Ravi", 1234));

function logins(username: string, password: number): string {
    return "Welcome " + password;
}

console.log(logins("Ravi", 1234));

function ad(c:number,d:number):number
{
    return c+d
}
console.log(ad(10,5))

let nam:string="kk"
let age:number=22
console.log(nam,age)

function multi(x:number,y:number)
{
    return x+y
}
console.log(multi(4,3))

let mark:number[]=[50,22,10]

for(let m of mark)
{
    console.log(m)
}

let stu:{name:string}={
    name:"ss"
}
console.log(stu.name)

let rs=Number("5")+2
console.log(rs)

//to convert the number

//Number()
//pareint()
//parefloat()

let x="25.6"
console.log(Number(x))//number we use decimal and normal number
console.log(parseInt(x))// it will remove the decimal 
console.log(parseFloat(x))//decimal

//convert to string

let num=100

console.log(num.toString())
console.log(typeof num)

//convert to boolean

console.log(Boolean(1))
console.log(Boolean(0))
console.log(Boolean(""))
console.log(Boolean("welcome"))

//typecasting

// +value= number
// value +" "=string
//!! value =boolean

let y="50"
console.log(+y)//number
console.log(y+" ")//string
console.log(!!y)

//function

function ad(a:number,b:number)
{
    return a+b
}
console.log(ad(5,3))

//optional function (?)

function work(name:string,age?:number)
{
    console.log(name,age)
}
work("hhh",22)

//rest operator(...)
function sum(...nums:number[]):number
{
    return nums.reduce((a,b)=> a+b,0)
}
console.log(sum(1,2,3,4)) // a=1 b=2 =3

//arrow function

const mul=(a:number,b:number):number=>a*b
console.log(mul(10,10))

//function overloading

function display(value:string)

function display(value:number)

function display(value:any)

{
    console.log(value)
}
display(22)
display("bye")
display(2.5)

//void function

function message(msg :string):void
{
    console.log(msg)
}
message("hello all")

//never function

function errormsg():never
{
    throw new Error("something went wrong")
}
//errormsg()

//using try and catch

try{
    errormsg()
}
catch(e)
{
    console.log("error handled:", e.message)
}

//function 
let ads=function(a:number,b:number):number
{
    return a+b
}
console.log(ads(2,3))

//callback function

function process(num:number,callback:(x:number)=> number)
{
    return callback(num)
}

let rss=process(5,(x)=> x*2)
console.log(rss)

//generic function <t>= ide

// function identity<T>(value:T):T{
//     return value
// }
// console.log(identity<number>(10))
// console.log(identity<string>("10"))

//async function

// async function getdata():Promise<string>

// {
//     return "data recived"
// }
// getdata().then(res=>console.log(res))

// //await

// async function main()
// {
//     const ress=await getdata()
//     console.log(ress)
// }
// main()

