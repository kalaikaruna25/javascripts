//array length
 let basket=["apple","mango","orange"]
 //index=0
 //length=1
 console.log(basket.length)

 //boolean

 let status=[true,false,true]
 console.log(status)

 //replace 
  let baskets=["apple","mango","orange"]
  console.log(baskets[1])
   baskets[1]="banana"
   console.log(baskets)

   //push adding values at last
   baskets.push("fruits")
   console.log(baskets)

   //unshift add value at first
   baskets.unshift("gova")
   console.log(baskets)

   //pop removes the value at last
   baskets.pop()
   console.log(baskets)

   //shift  removes the value at first
   baskets.shift()
   console.log(baskets)
console.log(baskets)

//for loop
for(let i=0;i<baskets.length;i++)
{
    console.log(baskets[i])
}

//for each
baskets.forEach(function(item)
{
    console.log("new"+item)
}
)

//indexof
let group=[10,20,30,40,30,30]
console.log(group.indexOf(30))

//last index of
console.log(group.lastIndexOf(30))

//include
console.log(group.includes(20))
console.log(group)

//splice
group.splice(1,4)
console.log(group)
//10=0
//20=1
//30=2
//40=3
//30=4
//30=5

//slice
let ff=[ 'gova', 'apple', 'banana', 'orange', 'fruits' ]

let newff=ff.slice(1,3)

console.log(newff)

console.log(ff)

console.log(newff)

//conat

let d=[1,2]
let e=[3,4]

let c=d.concat(e)
console.log(c)

//joins
let ffs=[ 'gova', 'apple', 'banana', 'orange', 'fruits' ]
console.log(ffs.join("="))

//filter
let marks = [35,85,45,90];

let pass = marks.filter(m => m > 50);

console.log(pass);

//map
 let num=[1,2,3]
  let square=num.map(n => n*n)// 1x1=1 2x2=4 3x3=9 
  console.log(square)

  // Normal Function
 function add(a, b) {
     return a + b;
  }
console.log(add(5,6))


// let add = (a, b) => a + b;
// console.log(ad12d(2,5))

// let ss=(c,d) => c+d
// console.log(ss(10,25))

let multiply = (a, b) => a * b;

console.log(multiply(5, 3))
//for each
let nu=[20,30,40]
nu.forEach(n => console.log(n))

//function
function welcome()
{
    console.log("welcome")
}
 welcome()
 welcome()

function ad(s,t)
{
    console.log(s+t)
}
ad(10,10)

function mul(x,y)
{
    return x*y
}
console.log(mul(20,10))

let sq=n=>n*n
console.log(sq(4))

let gr=() =>console.log("hello")
gr()

let na="kalai"

function show()
{
    let na="local"
    console.log(na)
}
show()
console.log(na)

if(true)
{
    let city="ch"
    
}
//console.log(city)

for(let i=0;i<3;i++)
{
    console.log(i)
}

let g=10

function outer()
{
    let f=20

    function inner()
    {
        console.log(g+f)
    }
    inner()
}
outer()

let ma=[35,40,55,80]

let pa=ma.filter(m => m>=70)

console.log(pa)

let nums=[10,20,30]
let sum =nums.reduce((total,n) => total+ n,1)
console.log(sum)

let nuu=[50,20,30]
let su=nuu.reduce(function(total,n)
{
    return total+n
} ,0)
console.log(su)

let ns=[10,20,30,40,50]
let re=ns.find(n => n>25)
console.log(re)

let names = ["Monika", "Ravi", "Anu"];
names.sort();
console.log(names)

let numbers = [10, 5, 100];
numbers.sort((a, b) => b - a);
console.log(numbers)