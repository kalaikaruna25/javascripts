let a=true

let pass=!a

console.log(a)//true
console.log(pass)//false

let validuser="manager"

let password="12345"

if(validuser==="manager" &&  password==="12345" )
{
    console.log("success")
}
else{
    console.log("fail")
}

//switch

let day=2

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
}

let week="wed"

switch(week)
{
    case "sun":
        console.log(" 8  o clock")

        case "sat":
            console.log("7 o clock")
            break

        case "mon":
            console.log("6 o clock")    

            default :
            console.log("inavalid")
}

//string operator

let first="kalai"
let last="k"
let result=first+" "+last //kalai k
console.log(result)

//array
let ar=[]
console.log(ar instanceof Array)

//ternary

let numb=20

let results=(numb>=18)? "hello":"welcome" //20>=18 true
console.log(results)

//for loop
console.log("hello")//1   i=1 
console.log("hello")
console.log("hello")
console.log("hello")
console.log("hello")//5

for(let i=1;i<=5;i++)
    //i=1  1<5=true 
    //i=2  2<5 true
    //i=3  3<5  true
    //i=4 4<5   true
    //i=5 5<=5  false
    {
        console.log("hello",i)
    }
    console.log("end")

    //while loop
    let k=1
    while(k<=5)//1>=5 
    {
        console.log("wel",k)
        k++
    }
    //do while
    let s=1

    do{

        console.log(s)
        s++
    }  while(s<=5);

    // break

    for(let i=1;i<=10;i++)//
    {
        if(i==5)
        {
            continue
        }
        console.log(i)
    }

