//for loop
for(let i=1;i<=5;i++)
{
    console.log("hello")
}

let k=1 //start

//while loop increment
while(k<=5)
{
    console.log("hello")
    k++
}

//while loop dec
let j=10

while(j>=1)
{
    console.log(j)
    j--
}

//do while
let f=1
do{
console.log(f)
f++
}while(f<=5)

    let fr=["apple","orange"]
    console.log(fr)

for (let basket of fr)
    {
     console.log(basket)
     }

     //break

     for(let d=1;d<=10;d++) //d=1 1<10 true //d=2 2<10 //d=3 //d=4 //5 //d=6
     {
        if(d==5) //1==5 //2==5 //3==5 //4==5//5=5 //6==5
        {
            continue
        }
        console.log(d) //1 //2 //3 //4 //6
     }
   

     //object

     let person={
        name:"ravi",
        age:55,
        city:"chennai"
     }
     //object properties
     console.log(person.name)//key
     console.log(person.age)

     //bracket notations
     console.log(person["name"])//[keys]

     //adding new value to object

     person.salary=20000
     console.log(person)

     //delete the product

     delete person.city
     console.log(person)

     //function

     let user={
        na:"kumar",
        office : function ()
        {
            console.log(this.na)
        }
     }
     user.office()