//arthematic operators

let a=10

let b=5

console.log("add",a+b)//15
console.log("sub",a-b)//10-5=5
console.log("mul",a*2)//10x2=20
console.log("div",a/2)//10/2=5
console.log("mod",a%2)//reminder

//assignment opeartor

let x=10
x+=5
console.log(x) //15

x -=5
console.log(x)//10

x/=5
console.log(x)//2

x*=5
console.log(x)

//and (&&)    or||
//and true true =true    true  false =false 
// or true false =true   false false=false

//and &&
let age=20

if(age <18 && age<60)//20 <18 false && 20<60 true
{
    console.log("hello")
}

//or ||
if(age <18 || age<60)//20 <18 false || 20<60 true
{
    console.log("hello all")
}

//comparison operator

let e=10 //number
let d="10"//string
let f=5

console.log(e==d)//10==10 value
console.log(e===d)//data type
console.log(e!=f)//10 !=not equal 5
console.log(e>f)//10>5 true
console.log(e<=d)//10<=10

//increment

let i=5

i++//5+1=6
i--//6-1=5
i++
console.log(i)

//if

let marks=70

if(marks>=50)//70<=50 true
{
    console.log("pass")
}

//if else

if(marks <=60) // 70<=60 false
{
    console.log("good")
}
else{
    console.log("bad")
}

//else if

let score=85

if(score<=90) //85<=90 true
{
    console.log("snacks")
}
else if(score >=75) // 85 >=75 true
{
    console.log("noodles")
}
else{
    console.log("order food")
}

//nested if

if(marks <=35)//70<=35 false //outter if
{
    console.log("pass")

if(marks <=75) //70<=75 true //inner if
{
    console.log("just pass ")
}

}
else
{
    console.log("fail")
}

//switch statement

let day=6

switch(day)
{
    case 1:
        console.log("monday")
        case 2:
            console.log("tuesday")
            break
            case 3:
                console.log("wed")
                case 4:
                    console.log("thurs")
default:
    console.log("end")

}

//string in switch
let week="sun"

switch(week)
{
    case "fri":
        console.log("friday")
        case "sun":
            console.log("sunday")
}

//ternary operator

let sun=20

let result=(sun<=18)? "eligible":"not eligible"//20< 18 false
console.log(result)

//string operator

let firstname="hello"

let secondname="all"

let fullname=firstname+"#$%^&"+secondname
console.log(fullname)

//loops

console.log("playing")  //starting position =1

console.log("playing")

console.log("playing")

console.log("playing")

console.log("playing") //ending position =5

for( let i=1 ;i<=5;i++) //1>5 false //i=1  1<5 true=playwright
                                   //i=2  2<5
                                   //i=3  3<5
                                   //i=4  4<5
                                   //i=5 5<=5 false
{
    console.log("playwright")
}
console.log("ended")


//while
let j=1

while(j<=5)
{
    console.log("tyepescript",j)
    j++
}

//do while
let k=1

do{
    console.log(k)
    k++
}while(k<=10)


   //enhanced loop
   
   let fruits=["apple","orange","mango"]

   console.log(fruits)
   console.log(fruits[0])
   console.log(fruits[1])
   console.log(fruits[2])

   for(let basket of fruits)
   {
console.log("prices",basket)
   }

//jump statement

   //break

   for(let h=1;h<=10;h++)// 3<10
   {
    if(h==3)//1==3 h=2==3 3==3
    {
        break
    }
    console.log(h) //1 //2 
   }


   //continue
   
   for(let h=1;h<=10;h++)// 3<10
   {
    if(h==3)//1==3 h=2==3 3==3
    {
        continue
    }
    console.log("continue",h) //1 //2 
   }

   //function

   //simple function

   function welcome()
   {
    console.log("welcome to java script")
   }
   welcome()
   welcome()
   welcome()
   

   //function parameter

   function add(a,b)
   {
console.log(a+b)
   }
add(2,3)

//return function
function mul(c,d)
{
return c*d
}

let results=mul(4,3)
console.log(results)

//global scope

let names="working" //global value

function shownames()
{
    console.log(names)
}
shownames()

//local 

let message="global"

function demo()
{

    let message="local"
    console.log(message)
}
demo()
console.log(message)

//function scope

function test()
{
    let age=20
    console.log(age)
}
test()
test()
test()

console.log(age)

//arrow function

const tree = ()  =>
{
    console.log("water")
}
tree()

//block scope

if(true)
{
    let city="chennai"
    console.log(city)
}

//chain function

let aa=10

function outer()
{
    let bb=20

    function inner()
    {
        console.log(aa+bb)
    }
    inner()
}
outer()

//arrow function parameter

let ss =(x,y) =>  x+y
console.log(ss(10,11))

//objects

let person={

name:"aaaa",

age:55 ,

city:"chennai"


}

console.log(person)

//by using object properties

console.log(person.name)

//bracket [] keys

console.log(person["city"])

//adding new value to object

person.salary=4000 

console.log(person)

//delete the key

delete person.age

console.log(person)

//object with function

let name="javascript"

let user={

name:"bbbb",
 play:function()
 {
    console.log("hello",this.name)
 }

}
user.play()

//object with function 

let cal={ //cal=object

    a:10,
    b:20,

    add:function()
    {
        return this.a+ this.b //10+20=30
    },

    sub:function()
    {
        return this.a- this.b //10-20=10
    }
}
console.log(cal.add())
console.log(cal.sub())

//array

//10,   true,"hello" 
//0      1     2     index
//1      2     3     length

let number=[10,20,30,40,50]

console.log(number)

console.log("second position",number[2]) 

//2 dimensional array  [row]  [col]
let matrix =[
[1,2,3],
[4,5,6],
[7,8,9]
]
console.log(matrix[0][1])
console.log(matrix[1][2])

//mixed array

let data=["aaa",25,true,5000]
console.log(data[1])

//array of object

let students=[
    {name:"aaa",marks:50}, // 0 position
    {name:"bbbb",marks:60}, // 1 position
{name:"ccccc",marks:66} // 2 index position

]
console.log(students[1].name)
console.log(students[1].marks)

//using new keyword

let num=new Array(10,20,30)
console.log(num)

//length
console.log(num.length)

//boolean

let state=[true,false,true]

console.log(state)

const fruit=["apple","apple","banna","orange","orange","orange"]

console.log(fruit.length)

//replacce
fruit[1]="mango"
console.log(fruit)  

//push value will be added at last

fruit.push("basket")
console.log(fruit)

//unshift  value will add at first

fruit.unshift("trees")
console.log(fruit)

//pop last index will be removed

fruit.pop()
console.log(fruit)

//shift  first index value will be removed
fruit.shift()
console.log(fruit)

//for loop


 for(let i=0;i<fruit.length;i++) //i=0 i<1
 {
     console.log(fruit[i]) 
}

//for each
fruit.forEach (function(item)
{
    console.log("new",item)
})

//enhanced loop

for(let bag of fruit)
{
    console.log(bag)
}

//indexof
console.log(fruit.indexOf("orange"))//3

//lastindexof

console.log(fruit.lastIndexOf("orange"))//5

//include

console.log(fruit.includes("apple"))

//splice change the value

let numbers=[10,20,30,40,50,60]
// numbers.splice(1,4)
// // console.log(numbers)

//slice  give the correct value at first change the last value

let newnumb=numbers.slice(1,3) //20 
console.log(newnumb)

//concat

let dd=[1,2]

let cc=[3,4]

let ee=dd.concat(cc)

console.log(ee)

//join

console.log(fruit.join("="))

//filter

let mar=[35,85,45,90]

let pass=mar.filter(m => m>=50) 
console.log(pass) //                       function sum(a,b)
                                                           //    {
//map
const nums=[1,2,3]

let sq=nums.map(n => n*n)//1x1= 1  2x2=4  3x3=9
console.log(sq)

//reduce

let val=[10,20,30]

let store=val.reduce((total,n) => total+n,0)// 
console.log(store)    
                                                                                                                             
// step         total        n        total+n           value
//1               0          10       0+10              10
// 2             10           20      10+20              30
//3               30          30      30+30              60

//sort

let ns=[10,5,100]
ns.sort((a,b)=> b-a) // ascending = 10-5= 5-100=95 
console.log(ns)

//(a-b)=ascending order
//(b-a)=descending order

//arrow functions

let vv=() => console.log("welcome all")
vv()

//normal function
function ads()
{
    console.log("bye")
}
ads()

//arrow function using parameter
let vs=(g,h) => g+h
console.log(vs(10,25))

//normal function with parameter
function subb(b,n)
{
    return b-n
}
console.log(subb(5,6))

//for each in arrow function

let nubs=[11,22,33,44,55]

nubs.forEach(n => console.log(n))

//arrow parameter

let sqs=n => n*n
console.log(sqs(4))

//call

//call function immediately and allow you to pass argument one by one 
//syntax
//functionName.call(object,arg1,arg2)

let users={

    name:"dev"
}

function red(age)
{
console.log("hello"+this.name+age)
}

red.call(users,25)


//apply

//syntax
//function name.apply(object,[arg1])

red.apply(users,[50])

//bind

let blue=red.bind(users,22)
blue()

//arrow functions

const use=[{name:"dddd",id:101,age:55},
    {name:"eeee",id:102,age:65},
     {name:"fffff",id:103,age:75},
      {name:"gggg",id:104,age:85},

]
console.log(use[0].id)
console.log(use[0].id)

// //push( add at end)

// use.push({name:"hhhh",id:105,age:95})

// console.log(use)

// //find()
// const u1=use.find (u => u.id=102)
// console.log(u1)

// //filter
 const eligible=use.filter(u => u.age >=65)

 console.log(eligible)

//map
const ids=use.map( u=> u.id)
console.log(ids)

//oops

class studen {  //class blue print

    start() 
    {
        console.log("car")
    }

}

// varaiable =new class name to create object
let c1=new studen()  //c1=object name
c1.start()


//inheritance

class parent
{
    method1() //normal method
    {
        console.log("parent property")
    }
}


class child extends parent
{
    method2()
    {
        console.log("child class property")
    }
}

let ce=new child()
ce.method2()
ce.method1()

//parameter passing

class ball
{
    baskets(apple) //apple =parameter
    {
        console.log("fruits",apple)
    }
}
let bb=new ball()
bb.baskets(40)

//constructor

class football
{
    constructor() // constructor method
    {
        console.log("playing")
    }
}
let ff=new football() // constructor method perform when the object is created


//constructor with parameter

class way
{
    constructor(name,age)
    {
        console.log(name,age)
    }
}
let ww=new way('jj',22)


class park
{
    constructor(name,age)
    {
        this.name=name
        this.age=age

    }

    show()
    {
        console.log(this.name,this.age)
    }
}
let ps=new park('ffff',55)
ps.show()

//super key word

class dad{

    constructor(name)
    {
        this.name=name
    }

}

class son extends dad{
    constructor(name,age)
    {
        super(name)
        this.age=age
    }

    property()
    {
        console.log(this.name,this.age)
    }
}

let sss=new son('dev',10)
sss.property()


//super cal by parent method

class animal
{
    eat()
    {
    console.log("animal")
    }

}

class cat extends animal{

    eating()
    {
        super.eat()
        console.log("cat")
    }
}
let aaa=new cat()
//aaa.eat()
aaa.eating()

//polymorphism 
//two types 
//method overloading
//method overriding  -runtime polymorphism
//different class
//same method name

class forest
{
    animal()
    {
        console.log("animal eat")
    }
    going()
    {
        console.log("travel going")
    }
}

class travel extends forest
{
    animal()
    {
        console.log("animal travel")
    }
}

class cow extends forest
{
    animal()
    {
        console.log("cow eat")
    }
}

//object for travel class
let ffs=new travel()
ffs.animal()
ffs.going()

let ccs=new cow()
ccs.animal()

//abstraction
//it does not have direct abstract keyword like java

class atm
{
    withdraw (ammount)
    {
        console.log("withdraw",ammount)
    }
}
let at=new atm()
at.withdraw(1000)

// features              # private                    _ protected

//access outside          not allowed                  allowed
// access in child          not                         allowed

//private (#)

class bank 
{
    #balance=1000

    getbalance()
    {
        return this.#balance
    }
    
}
let bc=new bank()
console.log(bc.getbalance())


//parameter passing in normal method using private (#)

class works{

#paying=4000

getpaying()
{
    return this.#paying
}

setBalance(ammount)
{
    this.#paying=ammount
}


}
let bcc=new works()
bcc.setBalance(2000)
console.log(bcc.getpaying())

//constructor method using private

class idfc
{
    #bank
    constructor(bank)
    {
   this.#bank=bank
    }

    getbank()
    {
        return this.#bank
    }
}
let bg=new idfc(1000)
console.log(bg.getbank())

//protected (_)

class third
{
    constructor(name)
    {
        this._name=name
    }
}

class four  extends third
{
    display()
    {
        console.log(this._name)
    }
}

let eee=new four("book")
eee.display()

//protected (_)

class stamp
{
    constructor(name)
    {
        this._name=name
    }
}
let st=new stamp("postoffice")
console.log(st._name)

//oops
//inheritance   =extends
//polymorphsim   =same method name
//abstraction  = data hide perform internally
//encapsulation =private(# ) ,protected(_)
















