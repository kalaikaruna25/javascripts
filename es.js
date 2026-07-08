//ES6 features
//let and const

let age=10
age=25//reassign
console.log(age)

const pi=3.14
// pi=4 error
console.log(pi)

//arrow function
const mul =(a,b) => a*b
console.log(mul(4,5))

//template literals

let name="kalai"
console.log(`hello${name}`)

let person ={na:"kkk",ag:22}
let{na,ag}=person                 // let na=person.na
 console.log(person)                //let ag=person.ag

 //spread operator

 let arr1=[1,2]

 let arr2=[...arr1,3,4]
 console.log(arr2)

 //rest operator
 function sum(...nums)
 {
    return nums.reduce((a,b)  => a+b)
 }
 console.log(sum(1,2,3))
//num[1,2,3]
//step1 : a=1 b=2 a+b 1+2=3
//step 2: a=3 b=3 a+b 3+3=6

