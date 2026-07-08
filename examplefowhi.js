for(let i = 1; i<=5; i++)
{
    console.log(i);
}

let i = 1;

//while
while(i<=5)
{
    console.log(i);
    i++;
}

//do while
do
{
    console.log(i);
    i++;
}
while(i<=5);

//enhanced loop

let fruits = ["Apple", "Orange", "Mango"]
for(let fruit of fruits)
{
    console.log(fruit);
}

//object will be key pair
let student = {
    name : "Ravi",
    age : 20,
    city : "Chennai"
};

for(let key in student)
{
    console.log(key);
}

for(let key in student)
{
    console.log(student[key]);
}

//break
for(let i = 1; i<=5; i++)
{
    if(i==3)
    {
        break;
    }
    console.log(i);
}

//continue
for(let i = 1; i<=5; i++)
{
    if(i==3)
    {
        continue;
    }
    console.log(i);
}