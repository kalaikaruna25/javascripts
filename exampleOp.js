//operators
let a=10
let b=5

//arthematic
console.log(a+b)//15
console.log(a%b)//reminder 0
console.log(a/b)//2
console.log(a*2)//10x2=20
console.log(a**2)//100
console.log(a-b)//10-5=5

//assignment oprators
let x=10
x+=5
console.log(x)//15

x-=5
console.log(x)//5

x*=5
console.log(x)//50

x/=5
console.log(x)//10

//comparison oprator

let e=10
let d="10"
let c=5

console.log(e==d)//true based on value
console.log(e===d)// equals value and type false
console.log("not equal:",e!=c)//true
console.log("greater",e>d)//10>10 false
console.log(e<d)//10<10 false
console.log("greater then equal:",e<=d)//10<=10  true
console.log("lesserthen equal to:",e>=d)//true

//increment operator
let i=5
i++//6
i--//5
console.log(i)

//logical operator
//&&
let age=20

// if(age>18 && age>60)//20>18 true &&  20<60 true
// {
//     console.log("eleigbile")
// }

//or operation
if(age>18 || age>60)//20>18 true || 20>60 false
 {
     console.log("eleigbile")
 }

 //string operators
 
let firstName = "Monika";
let lastName = "R";
let fullName = firstName + " " + lastName;
console.log(fullName); // Monika R

//ternary opration
let ages = 17;
let result = (ages >= 18) ? "Eligible" : "Not Eligible";
console.log(result);

//array
let arr = [];
console.log(arr instanceof Array); // true
