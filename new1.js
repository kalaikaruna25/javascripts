//global value in export

// export const na="java script"  // global value

// export class user{
//     constructor(age)
//     {
//         this.age=age
//     }
//     show()
//     {
//         console.log(this.age)
//     }
// }

//mixed export

export const pi=3.14

export function sq(x)
{
    return x*x
}

export default function message()
{
    console.log('welcome')
}

//rename import(as keyword)

export function bank(a,b)
{
    return a+b
}
export function banking(a,b)
{
    return a-b
}
//es6 features
const mul=(a,b) => a*b
console.log(mul(4,5))

let name="java"
console.log(`hello${name}`)

const time=Date.now()
console.log(time)

const dat=new Date(1781234397402)
console.log(dat)

//spread operator
let ar=[1,2]

let ar2=[...ar,3,4]
console.log(ar2)

function sum(...num)
{
    return num.reduce((a,b)=>(a+b)) //a=1 b=2 1+2=3 +3=6
}
console.log(sum(1,2,3))



