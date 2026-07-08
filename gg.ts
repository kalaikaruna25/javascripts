function add(a:number,b:number)
{
    return a+b
}
console.log(add(10,5))

//typescript variable

let nam : string="ravi"
let age :number=22
let student: boolean=true
console.log(nam,age,student)

//type script functions parameter

function mul(x:number,y:number)
{
return x*y
}
console.log(mul(4,3))

//array in typescript

let marks:number[]=[80,20,40]
console.log(marks[2])
console.log(marks[0])

 for( let m of marks)
 {
     console.log(m)
 }

 //object in typescript

 let stude:{name:string ; age:number}=
 {
    name:"wel",
    age:20
 }
   console.log(stude) 

   //union type

   let id:number|string

   id=101
   console.log(id)

   id="welcome"
   console.log(id)

   //example

   function login(username:string,password:number):string
   {
    return "welcome"+password
   }
   console.log(login("ravi",123))
 