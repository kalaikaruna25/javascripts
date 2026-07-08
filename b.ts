 let ns:string="gggg"

 let ags:number =55

 let present :boolean=true

 console.log(ns,ags,present)

 //function in type script

 function mls(x:number,y:number)
 {
    return x+y
 }
 console.log(mls(4,3))

 //array

 let make:number[]=[50,10,40,20,]

 for(let m of make)
 {
    console.log(m)
 }

 //object

 let schls:{na:string;id:number}={
    na:"hhhhh",
    id:444444
 }
 console.log(schls)

 //union type

 let ids:number|string|boolean
 ids=110
console.log(ids)

ids=true
console.log(ids)

//class

class pay
{
    present:string;
    constructor(present:string)
    {
        this.present=present
    }
    trees()
    {
        console.log(this.present)
    }
}

let cc=new pay("ddddd")
cc.trees()

function login(username:string,password:number):string

{
    return  "welcome"+username
}
console.log(login("hhhhh",45612))


let x="25.3"
console.log(Number(x))

let num=100
console.log(String(num))
console.log(num.toString())
console.log(typeof(num))

console.log(Boolean(1))

console.log(Boolean(0))

console.log(num+" ")
console.log(typeof " ")


 