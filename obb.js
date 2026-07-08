const  person={
    name:"mon",
    age:22,
    city:"tr"
}

console.log(person.name)

console.log(person["age"])

person.city="chennai"
console.log(person.city)

person.state="tamil"
console.log(person)

delete person.city
console.log(person)

const  employee={
    name:"baa",
    address:
    {
        city :"trichy",
        pincode:1222
    },
    email:"bb"
    }
console.log(employee.address.city)

const uers=[
    
    {name:"kalai",id:101,age:1},
     {name:"deva",id:102,age:2}
    
]

console.log(uers[1].name)

uers.forEach(uers =>{
    console.log(uers.name+"-"+uers.id)
})

const company=
{
    name :"tcs",
    employee :
    [
        {name:"mon",id:101},
        {name:"deva",id:102}

        
    ]

    
}
console.log(company.name)

uers.unshift({id :4,name:"dd"})
console.log(uers)

const u=uers.find(u => u.id=2)
const el=uers.filter(u =>u.age>=0)


const up=uers.find(u=> u.id==2)

if(up)
{
    up.age=19
}

let users = [
 {id:1, name:"Monika"},
 {id:2, name:"Arun"},
 {id:3, name:"Priya"},
 {id:4, name:"Deva"}
];

users=users.filter(u =>u.id!=3)


users.pop()
users.splice(indexusers,1)
console.log(users)