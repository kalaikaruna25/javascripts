class car{
    start()
    {
        console.log("car")
    }
}
let cc=new car()// cc=object
cc.start()

class bike{ //class
    ride() //method
    {
        console.log("ride")
    }
}
let c1=new bike()
c1.ride()

//inheritance

class parent
{
    method1()
    {
        console.log("parent property")
    }
}
let ff=new parent()
ff.method1()

class child extends parent
{
    method2()
    {
        console.log("child property")
    }
}
let ch=new child()
ch.method1()
ch.method2()

//inheritance

class father
{
 toy()
 {
    console.log("toys")
 }

}

class son extends father
{

    boy()
    {
        console.log("boyname")
    }
    
}
let ss=new son()
ss.toy()
ss.boy()

class daughter extends father
{
    girl()
    {
        console.log(" girl name")
    }
}
let fs=new daughter()
fs.toy()
fs.girl()

//constructor method
class student
{
    constructor()
    {
        console.log("studend information")
    }
}
let cg=new student()//once object created constructor method will be called automatically
//cg.con

//parameter passing

class school{

    constructor(name,age) //constructor recives the value when object is created
    {
        this.name=name // this=stores values in a current object
        this.age=age
        console.log(this.name,this.age)
        
    }

}
let gg=new school("hello",55)




