//simple function
function welcome()
{
    console.log("welcome to java script")
}
welcome()

//function parameter

function app(a,b)
{
    console.log(a+b)
}
app(10,10)

function mul(x,y)
{
    return x*y
}
console.log(mul(20,10))

let result= mul(4,3)
console.log(result)

const green = () =>
{
    console.log("hello")
}
green()

//global function

let na="java script" //global

function show()
{
    console.log(na)
}
show()

// let user={
//     names:"kumar",
//     greet()
//     {
//         console.log("hello"+this.names)
//     }
// }
// user.greet()
    

let user =
{
    name: "Deva"
};


function showName()
{
    console.log(this.name)
}


showName(user);
//showName.call(user);


// function showReport()
// {
//     console.log("Patient Name: ", this.name);
// }

// let patient1 =
// {
//     name :"Latha"
// };

// showReport.call(user);

// function showBalance()
// {
//     console.log(this.name, " balance is ", this.balance);
// }

// let acc1 = 
// {
//     name: "Bala",
//     balance: 5000
// };

// showBalance.call(acc1);


