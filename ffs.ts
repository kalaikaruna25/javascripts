let nass:string="rrrr"

let numm:number=222

console.log(numm)


function mmmm(x:number,y:number)
{
    return x*y
}
console.log(mmmm(4,3))

interface sss
{
    nm:string,
    as:number
}

let s1:sss={
    nm:"lllll",
    as:55555
}
console.log(s1)

//class

class pers
{
    mm:string;
    constructor(nss:string)
    {
      this.mm=nss
    }
    tree():void
    {
        console.log("hello"+this.mm)
    }
}
let p1=new pers("kumar")
p1.tree()

//union type

let id:number|string
id=101
console.log(id)
id="welocme"
console.log(id)

//real time example

function login(username:string,password:number)
{
    return "welcome"+password//welcome kalai
}
console.log(login("kalai",1234))