let a=10
let b=5
console.log("addition :",a+b)//10+5=15
console.log("sub",a-b)//10-5=5
console.log("mul:",a*b)//10x5=50
console.log(a**2)//power
console.log(a/2)//10/2=5
console.log(a%2)//10%2 =0

//assignment operator

let x=10

x+=5//10+5=15
console.log(x) //x=15

x-=5 //x=15-5=10
console.log(x)// x=10

x/=5  //10/5=2
console.log(x) //x=2

//logical operators
//and &&
// true -true= true
//false -true=false

let age=18
if(age>20  &&  age<60)// 18>20 false && 18 <60 true
{
    console.log("eligible")
}

if(age<20 && age<60) // 18<20 true &&  18<60 true
    {
    console.log("eligible")
    }
//or operator  ||
//true true =true
//false true=true
//false false=false

if(age<50 || age>40)// 18<50 true ||  18>40 false
{
    console.log("pass")
}

if(age>50 || age>40) // 18> 50 false || 18>40  false
{
    console.log("fail")
}

//comparsion operator

let e=10  //number
let d="10" //string
let c=10
console.log("check the value:",e==d)//e=10==10 true it will check value
console.log("check it:",e===d)//it check the types
console.log(e!=c)//10!=5
console.log(e>c)//10>10 false
console.log(e>=c)//10>=10
console.log(e<=c)//10<10

//increment
let i=5
i++//6
i--//5
console.log(i)

//if else
let mark=70
if(mark<=50)//70<=50 false
{
    console.log("pass")
}
else{
    console.log("fail")
}

//else if

let score=85
if(score<=90)//85<=90 true
{
    console.log("snacks")
}
else if(score >=75)// 85>=75 true
{
    console.log("noodles")
}
else{
    console.log("order food")
}

//nested if
let ma=75
if(ma<=35) //outer if 75<=35 false
{
    console.log("pass")
    if(ma>=75) //inner if //75>=75 
    {
        console.log("distinction")
    }
}
else{
    console.log("fail")
}





