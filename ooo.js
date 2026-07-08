let s1=Symbol("id");//001
let s2=Symbol("id");//002
console.log(s1 == s2);
console.log(s1);

let login=true
console.log(!login)

//if
let a=10
if(a>20)//10>20
{
    console.log("pass")
}
else{
    console.log("fail")
}

//else if

let store=85

if(store>=90) //85<=90  true
{
    console.log("noodles")
}
else if(store<=75) //85>=75 true
{
    console.log("chips")
}
else
{
    console.log("order")
}

//nested if

let marks=75

if(marks<=35)//outer if 75<=35 false
{
    console.log("pass")

if(marks<=75) //inner if  75<=75 true
{
    console.log("next level")
}

}
else
{
    console.log("fail")
}

//switch

let day=7

switch(day)
{
    case 1:
        console.log("mon")
        case 2:
            console.log("tues")
            break
case 3:
    console.log("wed")
    case 4:
        console.log("thurs")
     default:
        console.log("end")   

}

let week="sat"

switch(week)
{
    case "1":
        console.log("8 o clock")

     case "sat":
        console.log(" 9 o clock")
        break
    
         default:
            console.log("good nit")
}

//ternary operator

let age=17

let result=(age>=18)? "eligible":"not eligible" //17>=18
console.log(result)

//for loop
console.log("hello")//1
console.log("hello")
console.log("hello")
console.log("hello")
console.log("hello")//5

for(let i=1;i<=5;i++)// i=1 1<5 true welcome i=2
                     //i=2 2<5 welcome  i=3
                     //i=3 3<5 welcome i=4
                     //i=4  4<5 welcome i=5
                     //i=5 5<=5 welcome i=6
                     //i=6 6<5 false 
{
    console.log("welcome",i)
}
console.log("not")

//decrement
for(let k=10;k>=1;k--)// k=10 10>=1  10
                     // k=9  9>1
{
    console.log(k)
}

 class fan{
 turnon()
 {
     this.#rot()
     console.log("fan")
 }
 #rot()
 {
     console.log("mo")
 }

 }
 let f=new fan()
 f.turnon()


// class fan {
//     turnon() {
//         this.#rot()
//         console.log("fan")
//     }

//     #rot() {
//         console.log("mot")   // changed here
//     }
// }

// let f = new fan()
// f.turnon()


