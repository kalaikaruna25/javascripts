
//mixed export
// import message,{pi,square} from './ma.js'
// message()//function call default
// console.log(pi) //export 1
// console.log(square(4))//export2

// export class
// import {na,user} from './ma.js'
// console.log(na) //export name
//  let u=new user(22) //export user class
//  u.show()

//rename of function
// import {add as sum,sub as min}  from './ma.js'

// console.log(sum(10,5))//export 1

// console.log(min(10,5))//export 2

//import all (*as)
import *as math from './ma.js'


console.log(math.na) //export name
// let u=new user(22) //export user class
// u.show()

console.log(math.add(5,2))

console.log(math.sub(5,2))

