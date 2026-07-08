let na:string = "hello "
//number ,string 
let num:number=123
let bool:boolean=true

//function

function ad(a:number,b:number)
{
    return a+b
}
console.log(ad(2,3))

//array

let arr:number[]=[1,2,3,4]

for(let m of arr)
{
    console.log(m)
}

//object
let obj:{name:string,age:number}=
{
name:"john",
age:30
}
console.log(obj)

//union type

let id:number|string
id=123
id="abcd"
console.log(id)

//class

class person
{
    name:string
    constructor(na:string)
    {
        this.name=na
    }
    green()
    {
        console.log("hello"+this.name)
    }
}
let p1=new person("kumar")
p1.green()

//interface
//structure of object
//interface define as a object format 
interface student
{
    name:string,
    age:number
}
let s1:student={
    name:"ravi",
    age:20
}
console.log(s1)

//enum function

// enum payment
// {
//     paid,unpaid,failed
// }
// function checkstatus(status:payment)
// {
//     if(status==payment.paid)
//     {
//         console.log("payment is successful")
//     }
// }
// checkstatus(payment.paid)


// enum Day
// {
//     SUNDAY,
//     MONDAY,
//     TUESDAY,
//     WEDNESDAY,
//     THURSDAY,
//     FRIDAY,
//     SATURDAY
// }

// function checkDay(today: Day): void
// {
//     if(today === Day.TUESDAY)
//     {
//         console.log("Today is Tuesday");
//     }
// }

// checkDay(Day.TUESDAY);

// //enum 
// // to define a set of name 
// enum direction
// {
//    up=1
// }
// let move:direction=direction.up
// console.log(move)

//async function
async function fetchdata():Promise<string>
{
    return "data "
}
fetchdata().then(res=>console.log(res))

//arrow function
const mul=(a:number,b:number):number=>a*b
console.log(mul(4,5))