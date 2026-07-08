class bank
{
    #balance
    constructor(balance)
    {
        this.#balance=balance
    }

    getbalance()
    {
        return  this.#balance
    }
}
let b=new bank(1000)
console.log(b.getbalance())

// class peron{
//     constructor(name)
//     {
//         this._name=name
       
//     }
// }
// let e=new peson("kalai")

//e.display()

// class employee extends person{
//     display()
//     {
//         console.log(this._name)
//     }
// }

 class person
 {
     constructor(name)
     {
         this._name=name
     }
 }
 let p=new person("kalai")
 console.log(p._name)

// class person {
//     constructor(name) {
//         this._name = name;
//     }
// }

// let p = new person("kalai");
// console.log(p._name);

class animal
{
    eat()
    {
        console.log("animal")
    }
}
class dog extends animal{
    eat()
    {
        console.log("dog eat")
    }
}
class cow extends animal{
    eat()
    {
        console.log("cow")
    }
}
let d=new dog()
let c=new cow()
d.eat()
c.eat()
d.eat()


class atm
{
    withdraw(ammount)
    {
        console.log("withdraw",ammount)
    }
}
let a=new atm()
a.withdraw(1000)

class fan{
    turnon()
    {
        this.#rotatemotor()
        
            console.log("fan")
        }
        #rotatemotor()
        {
            console.log("motor")
        }
    }

let f=new fan()
f.turnon()
