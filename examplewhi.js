for(let i=1;i<5;i++)
{

}

//while
//let i=1

// while(i<=5) //i=1 1<5 true 
// {
//     console.log("bala",i)
//     i++
// }

//do while
let i=1
do{
    console.log(i)
    i++
}
while(i<=5)

 //enhanced loop
 
 let fruits=["apple","orange","mango"]
 console.log(fruits)

for(let basket of fruits)   
 {
     console.log(basket)
  }

  //break
  for(let j=1;j<=5;j++) //j=1 1<5 true //j=2 2<5 true //j=3 3<5 true
  {
    if(j==3)//2==3 //3==3
    {
        console.log(122333)
        break
    }
    console.log(j)//1 2
  }

  //conitnue

  for(let k=1;k<=10;k++)
  {
    if(k==6)
    {
        console.log(" ")
        continue
    }
    console.log(k)
  }

  //object

  let school=
  {
    name:"bala",
    age:20,
    city:"chennai"
  }
  console.log(school)

  for(let key in school)
  {
    console.log(key)
  }

  for(let key in school)
  {
    console.log(school[key])
  }

  //nested if

  let marks=85

  if(marks<=55)//85<=55 false
  {
    console.log("pass")
    if(marks>=35) //true
    {
        console.log("just pass")
    }
  }
  else{
    console.log("fail")

  }

  //functions

  function add(a, b) {
    return a + b;
}

