//data
//let ,var ,const

let a=10 //let =data a=variable 10=value
//print a value


//let a=20 //decclare

a=20
console.log(a)
console.log(a)

//const
const b=30
//b=40
console.log(b)

//var

var c=50
//reassine
c=60
//redec
var c=100
console.log(c)

//let 

let e=70
console.log(e)//70
//reassine
e=80
//let e=90
console.log(e)//80

const f=90
//reassine
//f=100
console.log(f)


//number
let num=10.5
console.log(num)//10.5
console.log(typeof num)

//string
let name="a"
console.log(name)
console.log(typeof name)

//boolean
let present=false
console.log(present)
console.log(typeof present)

//undefined
let x
console.log(x)

//null
let y=null
console.log(y)

//object
//object is a non-primitive data type
//name,age,city=keys
//abc,20,chennai=values

let obj={
    name:"abc",
    age:20,
    city:"chennai"
}
console.log(obj.name)
console.log(obj)

//array
//10,20,30,40,
//0   1  2  3 =index
//[]=array
let arr=[10,20,30,40,"hello",true,'bye']
console.log("this is a an array format","=","+",arr)

//symbol
let s1 = Symbol("id");
let s2 = Symbol("id");

console.log(s1 === s2); // false

//operators
//arithmetic operators

let num1=10
let num2=5
//let num3=num1+num2
console.log(num1+num2)//10+20=30
console.log(num1-num2)//10-20=-10
console.log(num1*num2)//10x20=200

console.log(num1/num2)//10/5=
console.log(num1%num2)//10/5=0

//assignment operators
// let x=10
// x+=5//10+5=15 x=15
// console.log(x)
// x-=5//15-5=10 x=10
// console.log(x)
// x*=5//10x5=50 x=50
// console.log(x)

//comparison opertors
let a1=10  //number
let a2=10 //string

//(==)
console.log(a1==a2)// checks value 
console.log(a1===a2)//checks data type
console.log(a1!=a2)
console.log(a1>a2)//10>20=false
console.log(a1<=a2)//10>=10

//logical operators
//and(&&)
//true true =true
//true false=false

//or(||)
//true false=true
//false false=false

//not(!)
//true=false
//false=true

let a3=20
let a4=30

if(a3<10 &&  a4>20) //20<10 false && 30>20 true=true
{
    console.log("hello")
}

//or
if(a3<10 ||  a4>20) //20<10 false || 30>20 true=true
{
    console.log("pass")
}

//increment 
let i=5
i++  //i+1=6
i++ //7
i-- //7-1=6
++i
console.log(i)

//if
let mark=5

if(mark<20)//5<20=true
{
    console.log("pass the data")
}
else
{
    console.log("fail")
}

//else if
let mark1=50

if(mark1>20)//50>20=true
{
    console.log("noodles")

}
else if(mark1>40)//50>40=true
{
    console.log("chips")
}
else
{
    console.log("order food")
}

//nested if

let mark2=30

if(mark2<20) //outer if  30<20=false
{
    console.log("pass")
    if(mark2<40) //inner if  30<40=true
    {
        console.log("good")
    }
}
else
{
    console.log("fail")
}

//nested if 
let age = 25;
let hasLicense = true;

if (age >= 18) {
    if (hasLicense) {
        console.log("Eligible to drive");
    } else {
        console.log("License required");
    }
} else {
    console.log("Not eligible to drive");
}

//switch 

let day=6

switch(day)
{
    case 1:
        console.log("monday")
        case 2:
            console.log("tuesday")
       case 3:
        console.log("wednesday")
        break

        case 4:
            console.log("thurs")
            case 5:
                console.log("fri")
default:
    console.log("invalid")

}

let day1="sun"
let day3="sat"

switch(day1+day3)
{
    case "sunsat":
    console.log("mon")
break
    case "montues":
        console.log("tues")

}

//string operator
//"="+-+9

let first="java"
let second="script"

let fullname=first+"$"+" "+"#"+second
console.log(fullname)

//ternary operator (? expersioon 1:expression2)

let ages=17

let res=(ages>=18)?"eligible":"not elegible"
console.log(res)

//looping
console.log("hello")//i=1
console.log("hello")
console.log("hello")
console.log("hello")
console.log("hello")//last 5
//for loop

for(let i=1;i<=5;++i) //i=1 1<5 true  2<5  3<5 4<5 5<=5
{
    console.log("welcome all"+i)
}
console.log("ending")


//while loop

let j=1
while(j<=5)
{
    console.log("walking")
    j++
}

//do while loop

let kk=1

do{
    console.log("out")
    kk++
}while(kk<=5)

 //break
 
 for(let g=1;g<=10;g++)//g=1 1<10 true //g=2 2<10 true //3<10 true
 {

    if(g==3)//1==3 false //2==3 //3==3
    {
        continue //break
    }
    console.log(g)//1 //2 
 }

 //ehanced loop

 let fruits=["apple","orange","mango"]
 //index      0          1      2
 //length     1          2      3
 console.log(fruits)
 console.log(fruits.length)
 let basket=fruits.length
 console.log(basket)

 //for loop
 for(let r=0;r<basket;r++)
 {
console.log(fruits[r])
 }

 //enhanced loop
 for(let market of fruits)
 {
    console.log(market)
 }

 //function

 function welcome()
 {
    console.log("wel")
 }
 welcome()
  welcome()
   welcome()

   //function with parameter
  
   function add(a,b)
   {
    
    console.log(a+b)//add
   }
add(10,10)

//function with return
function mul(x,y)
{
    return x*y
}
//console.log(mul(10,10))

let divya=mul(5,5)
console.log(divya)

//global value

const gg="java script programs" //global value 

function show()
{
    console.log(gg)
}
show()

//function scope

function test()
{
    let aggs=20  
    console.log(aggs)   //local value
}
test()

let meassage="global"
function demo()
{
    let meassage="local"
console.log(meassage)
}
demo()

//arrow function
let green = () => console.log("jjj")
green()

//chain function

let aa=10 //global

function outer()
{
    let bb=20 //local
function inner()
{
    console.log(aa+bb)
}//inner function ends
inner()
}//outer function ends
outer()

//block function

if(true)
{
    let city="chennai"  //local
    console.log(city)

}
//console.log(city)

//class is a blueprint of object
//object run time memory allocation
//method(function)by using object

class animal{
 
    eat()
    {
        console.log("eating")
    }

}
let d=new animal()//new is keyword for creation of object
d.eat()

//parent 



class child 
{
    childproperty()
    {
console.log("childproperty")
    }
}
let ch=new child()
ch.childproperty()
//ch.fatherproperty()

class parent extends child  //parent=super class  //child =subclass
{
    fatherproperty()
    {
        console.log("fatherproperty")
    }
}
let dad=new parent()
dad.fatherproperty()
dad.childproperty()


//parent class=super

class father
{

sound() //
{
    console.log("father is shouting")
}

}
// let ff=new father()
// ff.sound()


class girl extends father
{
    sound()
    { 
    super.sound()
        console.log("running")
    }
}
let tt=new girl()
tt.sound()
tt.sound()
//polymorphism
//same function name , but each gives its own implementation

//method overloadind 
//different class name but same method name

//
class parent1
{
    method()
    {
        console.log("parents")
    }
}
let p1=new parent1()
p1.method()

//sum
 let sum=0
for (let i=1;i<=10;i++)
{
    //if(i%2!=0) odd   even i%2==0
    sum=sum+i
    //onsole.log(i)
    console.log(sum)
}
// sum=sum+i
//sum=0  i=1  0+1=1
//i=2  sum=1  1+2=3
//i=3  sum=3  3+3=6
//i=4  sum=6  6+4=10

//factorial

let fact=1
for(let i=1;i<=5;i++)
{
    fact=fact*i
    console.log("factorial number",fact)
}

//fact= 1    i=1
//fact = fact*i  1x1=1
//i=2  fact=1  1x2=2
//i=3  fact=2  2x3=6
//i=4  fact=6  6x4=24

//vowels

let str="hello"

let count=0

for(let i=0;i<str.length;i++)
{
    let ch=str[i]
    if(ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u') //i=0 h
    {
        count++
    }
}
console.log('vowels',count)//1

//tables
for (let i=1;i<=10;i++)// i=1  1<=10 true output=1  2
{
    table=5*i
    console.log("5 "+"x"+i+"="+table)//5x1=5
}

//count from 1 to 50
let co=0
for (let i=1;i<=10;i++)
{
    //co++
    console.log(i)
}

//function task

//1  Normal Function Write a normal function to add two numbers and print
    //the result.

    function addnumbers(num1,num2)
    {
        return num1+num2
    }

console.log(addnumbers(10,20))

//2.  Function with Parameters Write a function that takes a name as
   // parameter and prints “Hello ”.

   function glow(name)
   {
    console.log(name)
   }
glow("hello")

//3.  Function with Return Value Write a function that returns the square
    //of a number

    function square(num3)
    {
        return num3*num3 //1x1 =1  
    }
    console.log(square(5))

    //44.  Arrow Function (Lambda Function) Write an arrow function to find the
   // sum of two numbers.

const adds=(num4,num5)=>num4+num5
console.log(adds(10,20))

// type 2

const subs=(num6,num7)=>
{
    return num6-num7
}
let ressl=subs(20,10)
console.log(ressl)

//
5. // Anonymous Function Write an anonymous function to print “Welcome to
   // JavaScript”
    let wel=function()
    {
        console.log("welcome to javascript")
    }
    wel()
    //anonymous function with no name ...by declaring variable and assign the function to that variable

    //loop task questions

//8.  Write a program to print squares of numbers from 1 to 10. (Example:
 //   1 4 9 16 …)
  for(let i=1;i<=10;i++) //i=1 1<10=true i=2 2<10 true
  {
    console.log(i*i)//1x1=1 2x2=4
  }

  //9.  Write a program to print cubes of numbers from 1 to 10.

  for(let i=1;i<=10;i++)//i=1 i<10 true //i=2 2<10 true
  {
    console.log(i*i*i)//1x1x1=1 //2x2x2=8
  }

  //10. Write a program to display numbers divisible by 5 between 1 and 50.

  for(let i=1;i<=50;i++) //i=1 i=2 ,3,4,5,6,7,8,9,10
  {
    if(i%5===0)  //reminder 1%5=1 2%5=
    {
        console.log(i)
    }
  }

  //Write a program to print a star pattern:
  for(let i=0;i<=0;i++)
  {
    console.log("**")
  }

  class school
  {
    second()
    {
        console.log("second class")
    }
  }
let ss=new school()
ss.second()


//constructor
class student
{

constructor()
{
    console.log("play")
}

}
let cc=new student()



//constructor with parameter

let names="hhhhh"

let agess=55

class student2
{
constructor(bmw)
{
//names=names
console.log(bmw)
}

}
let hs=new student2("playwright  bmw")
//console.log(hs.names)

//constructor 
//once object is created the constructor method calls automatically
//console.log() when we declared inside the constructor method no need to use this keyword
//if the console.log()is declared outside the method we need to use this keyword to access the current value of object

class person
{
    constructor(names,agess)
    {
      this .names=names
      this. agess=agess
         
    }
    showing ()
    {
        console.log(this.names, this.agess)
    }
}
let pp=new person("dhhhhhh",45550)
pp.showing()

//super keyword in constructor method

class parent2
{
    constructor()
    {
        // names=names
        // agess=agess
       // console.log(names,agess)
       console.log("parent class")

    }
}
//let ppp=new parent2("nandhini",500)


class child2 extends parent2
{
    constructor(names)
    {
        //super("programs",600)
        super()
        console.log(names)
    }

}
let cccc=new child2("divya")

class parent3
{
    constructor(toys)
    {
        this.toys=toys
    }
    box()
    {
        console.log(this.toys)
    }

}
let kl=new parent3("doll")
kl.box()

//private (#)

class bank { //class
    #balan=1000

    paying() //method
    {
 console.log(this.#balan)
    }

}
let bb=new bank()//object 
bb.paying()

//constructor with private variable

class bank1
{
    #ammount //private variable
    constructor(ammount)//constructor method
    {
        this.#ammount=ammount//we have to this keyword to access the current value of object
    }
    getbalance()
    {
      
    }
}
let bs=new bank1(5000)
bs.getbalance()
  //console.log(bs.ammount)// the value is called outside of the class so it is not accessible because it is private variable

//protected (_)

class bank3
{
    constructor(_ammt)
    {
        this._ammt=_ammt
        console.log(this._ammt)
    }
}
let bss=new bank3(5000000)
console.log(bss._ammt)


//simple method in protected

class emp
{
    display(na)
    {
    this._na=na
    console.log(this._na)
    }
}
let ee=new emp()
ee.display("nandhini")

//object

let obj1={     //name,age,city=keys   abc,20,chennai=values  key and value pair
    name:"abc",
    age:20,
    city:"chennai"

}
console.log(obj1)

//specfic information
console.log(obj1.city)//chennai

//bracket notations
console.log(obj1["age"])//20

//adding new key and value

obj1.job="HR"

console.log("new",obj1)

//delete

delete obj1.age
console.log(obj1)

//object with function

let uses={
    na:"learning java script",
    book:function()
    {
        console.log("welcome to session",this.na)
    }
}
//console.log(uses)
uses.book()


//object with two function 

let calculator={

    a:10,
    b:5,
    add:function()
    {
        return this.a+this.b //15
    },
    sub:function()
    {
        return this.a-this.b
    }

}
console.log(calculator.add())
console.log(calculator.sub())
//object with method
let shs={
 a:50,
 b:20,
 add()
 {
    return this.a+this.b//70
 }

}
console.log(shs.add())

//array 
//index =0
//length =1
//h  e l l o
//  0  1  2 3 4   position
//1  2  3 4  5    length

let datas=["aaaa",45,2.5,true]
console.log(datas)

//position
console.log(datas[1])//45

//array of object

let phone=[ //phone
{name:"aaaaa",mark:100},//name:object 0 
{name:"abbb",mark:200}
]
console.log(phone[1].name)







































































