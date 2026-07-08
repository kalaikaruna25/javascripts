//normal method used inside the class
class car{
    display()
    {
        console.log("car ")
    }
}
let cc=new car()
cc.display()

//constructor method used inside the class
class ca{
    constructor()
    {
        console.log("car ")
    }
}
let cs=new ca()
//passing parameter in constructor

class student{
    constructor(name,age)//name , age parameters
    { this.name=name
     this.age=age
     console.log(this.name,this.age)

    }
}
let s1=new student("aaaa",22)

class studend{
    constructor(na,ag)
    {
       this.na=na
       this.ag=ag
    }
    show()
    {
        console.log(this.na,this.ag)
    }
}
let ss=new studend("kkkk",55)
ss.show()

class parent{
    method()
    {
        console.log("parent property")
    }
}

class child extends parent
{
    method2()
    {
        console.log("child property")
    }
}
let dd=new child()
dd.method()
dd.method2()

//by using super key word

class father{
    constructor(name)
    {
        this.name=name
    }
}

class baby extends father
{
    constructor(name,age)
    {
        super(name)
        this.age=age
        console.log(this.name,this.age)
    }
    show()
    {
        
    }
}
let gg=new baby("boy",1)
//gg.show()

//using super key in method

class animal{
    eat()
    {
        console.log("eating")
    }
}

class dog extends animal
{
    play()
    {
        super.eat()
        console.log("playing")
    }
}
let ds=new dog()
// ds.eat()
 ds.play()

 //polymorphsim

 class cat{
 jump()
 {
    console.log("animal jump")
 }

 }

 class tree extends cat
 {
    jump()
    {
        console.log("cat jump on tree")
    }
 }

 class cow extends cat
 {
    jump()
    {
        console.log("cow ")
    }
 }
 let hh=new cow()
 hh.jump()
 let tt=new tree()
 tt.jump()

 //feature               (#)private          (_)protected
 //access outside        not allowed          allow
 //access in child       not direct           allow
 //purpose                security            covention only

 //#private

//  class bank{
//     #balance=1000
//  }
//  let b=new bank()
//  console.log(b.#balance)

class pass{
    constructor(name)

    {
        this._name=name
    }
}
let pp=new pass("kalai")
console.log(pp._name)

//# private

class bank{
    #balance //private
    constructor(balance)
    {
        this.#balance=balance //1000
    }
    getbalance()// public method it return private value
    {
        return this.#balance
    }
}
let b=new bank(1000)
console.log(b.getbalance())

// _protected

class person
{
    constructor(name)
    {
        this._name=name
    }
}

class people extends person
{
    display()
    {
        console.log(this._name)//_ protected use it inside class and also in child class
    }
}
let ps=new people("kalai")
ps.display()

class atm
{
    withdraw(amount)// local variable
    {
        console.log(amount)
    }
}
let a=new atm()
a.withdraw(2000)

class fan{ //class=fan
    turon()//normal method  turnon=public method
    {
    
    this.#rotatemotor ()//private method #rotate private
        console.log("motor")
        }
        #rotatemotor ()
        {
            console.log("run")
        }
    }
    let f=new fan()
    f.turon()






