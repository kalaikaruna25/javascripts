function adds(a:number,b:number)
{
    return a+b
}
console.log(adds(10,5))

//typescript variable

let nas:string ="kalai" //let a="kalai"

let aa:number=222

let stu:boolean=true
console.log(nas,aa,stu)

//parameter

function mm(x:number,y:number)
{
    return x*y
}
console.log(mm(4,3))

//array in typescript

let ms:number[]=[40,10,20,50,60]

console.log(ms)

for(let marksheet of ms)
{
    console.log(marksheet)
}

//object in typescript

let sttu:{nas:string,agg:number}={
    nas:"ddddd",
    agg:21

}
console.log(sttu.nas)

//interface

interface school
{
    naa:string,
    aaa:number
}
