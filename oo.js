// class car{
//     start()
//     {
//         console.log("car")
//     }
// }
// let c1=new car()
// c1.start()

class p
{
    me()
    {
        console.log("cars")
    }

}
let cc =new p()
cc.me()

class c extends p
 {
    me2()
     {
         console.log("d")
     }
 }

 let ce=new c()
 ce.me2()
 ce.me()

 class bike
 {
    constructor()
    {
        console.log("c")
    }
 }
 let vv=new bike()

 class stu
 {
    constructor(name,age)
    {
        this.name=name
        this.age=age
        console.log(this.name,this.age)
    }
    
 }
 let s1=new stu("ravi",20)
 
