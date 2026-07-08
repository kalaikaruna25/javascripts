let school = [
 {id:1, name:"Ravi", age:25},
 {id:2, name:"Meena", age:30},
 {id:3, name:"Arun", age:22}
];

school.push({id:4,name:"kumar",age:24})
console.log(school)

school.unshift({id:0,name:"priya",age:27})
console.log(school)

let store=school.find(u =>u.id==2)
console.log(store)

let young=school.filter(u=> u.age<28)
console.log(young)

let up=school.find(u => u.id===3)

if(up)
{
    up.age=24
}
console.log("aft",up)

let index=school.findIndex( u=>u.id==1)
if(index !==-1)
{
    school.splice(index,1)

}
console.log(index)