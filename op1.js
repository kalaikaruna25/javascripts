//java script modules
//export

 export function pay(a,b)
{
    return a+b
}

export function wayy(c,d)
{
 return c-d
}


//export  variable and classes

 export const name="java script"  //global value

 export class users{

constructor(age)
{                          //local value
    this.age=age
    console.log(this.age)
}


}

//default function

//  export default function white(color)
// {
//     console.log("hello all"+color)
// }
// white("kkk")
// white("ooo")

//default functions

//  export default function login(us)
// {
//     console.log("user logined",us)
// }


//mixed export 

//   export const values=2.2   //global value

// export function square(x)  //local value
// {
//   return x*x
// }

//  export default function message()
// {
//     console.log("welcome all to playwright class")
// }


//export

export function go()
{
    console.log("going")
}

export function jumping()
{
    console.log("jumping")
}