let number=["one","two","three","four"]//n=4 n-1=4-1=3 0 to 3

console.log(number[1])

console.log(number.length)


//object

let bag={
    city:"chennai"
}
console.log(bag)

//if  else

let astudent=20
//let bstudent=true

if(astudent>40 && astudent<80)//20>40 false &&  20<80 true
{
    console.log("present")
}
else
{
    console.log("fail")
}

//else if

let score=85

if(score <=90)//85<=90 true
{
    console.log("noodles")
}
else if(score >=75) // 85>=75 true
{
    console.log("snacks")
}
else{
    console.log("order")
}

//nested if

let marks=75

if(marks>=35)//true
{
    console.log("pass")  
    if(marks <75) //false
    {
        console.log("distinc")
    }
}
else{
    console.log("fail")
}