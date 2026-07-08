function aad(a :number,b:number):number
{
return a-b
}
console.log(aad(10,5))

let nae:string="ravi"

let ages:number=22

let isstu:boolean=true
console.log(nae,ages,isstu)

let maa:number[]=[22,10,40,50]

console.log(maa)

for (let m of maa)
{
    console.log(m)
}

let stuent:{name:string,ag:number}=
{
name:"eee",
ag:21
}
console.log(stuent.name)

interface student
{
    name:string;
    age:number
}

let s1:student={
    name:"ravi",
    age:20
}

console.log (s1)

class persons
{
    na:string
    constructor(name:string)
    {
this.na=name
    }
    green ():void{
        console.log("hello"+this.na)
    }
}
let p1=new persons("kumar")
p1.green()

let id:number|string
id=101
console.log(id)

function logins(username:string,password:number)
{
    return "wel"+username
}
console.log(logins("ravi",123))