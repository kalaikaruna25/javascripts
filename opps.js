class cr{//class
sound()//method
{
    console.log("welcome to java script")
}

}
// to create object
let mm=new cr()//mm object
mm.sound()

class parent
{
    fatherproperty()//method
    {
        console.log("father property")
    }
}

class child extends parent
{
    girl()
    {
        console.log("child property")
    }
}
let ff=new child() //ff object
ff.girl()
ff.fatherproperty()

//super keyword in inheritance

class animal
{
    show()
    {
        console.log("showing")
    }
}

class dog extends animal
{
    eat(name)
    {
        //per.show()
        console.log("eating"+this.name)
    }
}
let dd=new dog("hello")
dd.eat("hello")
dd.show()





class student
{
    constructor()
    {
        console.log("welcome")
    }
}
let hh=new student()
//.co

class stu{
    constructor(na)
    {
console.log(na)
    }

}
let gg=new stu("llll")

//passing parameter to method

class cla{

    add(a,b)
    {
        console.log(a+b)
    }

}

let c1=new cla()
c1.add(10,10)

class schl
{
    constructor(id,age)
    {
       this.id=id
       this.age=age
    }
    display()
    {
        console.log(this.id)
        console.log(this.age)
    }
}
let s1=new schl("jjj",111)
s1.display()


//without creating another method parameter passed

class std{
    constructor(name,ages)
    {
        this.name=name
        this.ages=ages
        console.log(this.name,this.ages)
    }
}
let kl=new std("mmmmm",55)

//using super key word calling constructor

class fathers{
    constructor(names)
    
    {
        this.names=names
    }
}

class child1 extends fathers
{
    constructor(names,agg)
    {
        super(names)
        this.agg=agg
    }
    drive()
    {
        console.log(this.names,this.agg)
    }
}
let  s11=new child1("aaaaa",6666)
s11.drive()

//super key for method

class walk
{
    park()
    {
        console.log("flowere")
    }
}

class table extends walk
{
    go()
    {
        super.park()
        console.log("going")
    }
}
let tt=new table()
tt.go()

//polmorphism
//two types 
//1 method overlaoding =compile time polymorphism
//2 method overriding = runtime polymorphism
//method overriding 
// different class name
//same method name

class dad
{
    sound()
    {
        console.log("dad makes the sound")
    }
    glow()
    {
        console.log("glowing")
    }
}

class boys extends dad
{
    sound()
    {
        console.log("boys makes the sound")
    }
}

class girls extends dad
{
    sound()
    {
        console.log("girls make the sound")
    }
}

let a1=new boys()
a1.sound()
a1.glow()
a1.sound()
let a2=new girls()
a2.sound()

let a3=new dad()
a3.sound()

//#=private
//_=protected

//features            # private           -(protected)

//access outside      not allowed           allowed

// access in child       not                  allowed

//#private

class bank
{
    #balance
    constructor(balance)
    {
        this.#balance=balance
    }
    getbalance()
    {
        return this.#balance
    }
    
   
}
let ds=new bank(1000)
console.log(ds.getbalance())


//#private

class ses
{
    #numb=100

    shows()
    {
        console.log(this.#numb)
    }
}
let ffs=new ses()
ffs.shows()


class schls{
    #bank

    constructor(bank)
    {
        this.#bank=bank
    }
    car()
    {
        console.log(this.#bank)
    }
}
let ggs=new schls(200)
//console.log(this.#bank)
ggs.car()
   
//_protected

class parking
{
    constructor(pack)
    {
        this._pack=pack
    }
}

class bikes extends parking
{
    way()
    {
        console.log(this._pack)
    }
}
let ee=new bikes("ssss")
ee.way()


class van
{
    constructor(color)
    
    {
        this._color=color
    }
}
let vv=new van("red")
console.log(vv._color)

//private method

class fan
{
    turon() //public method
    {
        this.#rotate()
        console.log("fan is on")
    }

    #rotate()//method private
    {
   console.log("motor")
    }
}
let fff=new fan()
fff.turon()


//abstraction

class atm
{
    
    withdraw(ammount)
    {
        console.log(ammount)
    }
}
let aa=new atm()
aa.withdraw(500)




