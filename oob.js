function wel()
{
    console.log("welcome")
}
wel()
wel()

//function with parameter
//void=will not return
//return 

function add(a,b)
{
    console.log(a+b)
}
add(10,40)

//return

function mul(x,y)//local variable
{
    return x*y
}
//console.log(mul(11,11))

let result=mul(4,3)
console.log(result)

//global 
let name="deva" //global

function show()
{
    console.log(name)
}
show()

//function scope

function test()
{
    let aa=20
    console.log(aa)
}
test()
//arrow function

const bag =() => //=>arrow function
{
console.log("kkkk")
}
bag()

let square =n =>n*n
console.log(square(5))

function mul(x,y)//local variable
{
    return x*y
}
//console.log(mul(11,11))

let multiply =(a,b) =>a*b
console.log(multiply(5,3))

let tree =() => console.log("hello")
tree()

let student={
    name:"fff",

    jjjjj :function()
    {
console.log("hello"+this.name)
    }
}
student.jjjjj()
