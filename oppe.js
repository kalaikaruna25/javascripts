//arthematic operators

let a=10
let b=5

console.log(a-b)
console.log("add",a+b)
console.log(a*b)
console.log(a/b)//10/5 q=2
console.log(a%b)//reminder=0
console.log(a**2)

//assignment operator
let x=10
x+=5//15

console.log(x)//15

x-=5
console.log(x)//10

x/=5
console.log(x)

//logical operator
//&& true true
//true false=false

//or true false =true
// false false =false

let age=20
//and &&
if(age>18 &&  age<60)// 20>18 true 20<60 true
{
    console.log("elligible")
}
//or ||
if(age<18 || age<60)// 20<18 false 20<60 true
{
    console.log("elligible")
}

//comparison operator
let e=10
let d="10"
let c=5

console.log(e==d)//10=="10" based on value
console.log(e===d)//based on data format
console.log(e!=c)//10!=5
console.log(e<=d)//10<=10

//increment
let i=5
i++//6
i++//7
++i
i--
console.log(i)

//if
let mark=70

if(mark>=50)
{
    console.log("pass")
}

//if else
    let num=10

if(num>20)
{
    console.log("pass")
}
else
{
    console.log("fail")
}

//else if
let score=85

if(score<90)//85<90
{
    console.log("grade a")
}
else if (score<100)//85<100
{
    console.log("grade b")
}
else{
    console.log("fail")
}

//nested if
let ma=75
if(ma>=35)//75>35
{
    console.log("pass")
    if(ma>=75)
    {
        console.log("well perform")
    }
}
else{
    console.log("fail")
}
//switch statment

let day=4

switch(day)
{
    case 1:
        console.log("mon")
        case 2:
            console.log("tues")
            break
            case 3:
                console.log("wed")
                default :
                console.log("end")

}

let first="sund"

switch(first)
{
    case "sund":
        console.log("8 o clock")

}

//ternary

let ag=17

let result=(ag>=18)?"eligible":"not eligible"
console.log(result)
 

//for loop

for (let i=1;i<=5;i++) //i=1 1<=5 1
{
    console.log(i)
}

//while
let j=1
while(j<=5)
{
    console.log(j)
    j++
}

//do while loop

do{
    console.log(j)
    j++
}while(j<=5)

//enhanced loop

let fruit=["apple","mango","orange"]

console.log(fruit)

for(let k=0;k<=fruit.length;k++)
{
console.log(fruit[k])
}

//enhanced loop

for(let basket of fruit)
{
    console.log(basket)
}










