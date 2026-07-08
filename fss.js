const person =
{
    name:"kalai",
age:55,
city:"chennai"

}
console.log(person)
//bracket notation
console.log(person["age"])

console.log(person.age)
console.log(person)
//update

person.city="trichy"
console.log(person)

//adding new property
person.state="tamil nadu"
console.log(person)

//delete
delete person.city
console.log(person)

//nested object
const employee={ //outer object
    name:"bala",
    address:  //inner object
    {
        city:"chennai",
        pincode:62004
    },
    email:"bbbb",
}
console.log(employee.address.city)

//array of object

const users=[
    
       {name:"aaaaa",id:10},//0
       {name:"bbbb",id:20},//1
       {name:"cccc",id:30}//2

    ]
    console.log(users[1].name,users[1].id)
    console.log(users)

    //for each
    users.forEach(users =>{
        console.log(users.name+"-"+users.id)
    })

   // object with array

   const company={
    name:"tcs",
    emp:
    [
        {name:"sssss",id:20},
        {name:"dddddd",id:50}
    ]
   }
   console.log(company.emp[1].name)

//CRUD
//c=create
//r=read
//u=update
//d=delte

let us={
    name:"ravi",
    age:25
}
console.log(us)
//create

us.city="chennai"
console.log(us)

//read

console.log(us.name)

//update
us.age=30
console.log(us)

//delete
delete us.city
console.log(us)

//object

let school=[

   
        {id:1,name:"ravi",age:25},
        {id:2,name:"meena",age:30},
        {id:3,name:"arun",age:22},
    
]
console.log(school)

//push(add object at end)
school.push({id:4,name:"kumar",age:28})
console.log("after push:",school)

//unshift (add object at first)
school.unshift({id:0,name:"priya",age:27})
console.log(school)

//find
let store=school.find(u => u.id==2)
console.log(store)

//filter
let young=school.filter(u =>u.age<30)
console.log(youngvv)
   
 
