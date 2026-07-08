"use strict";
let na = "hello ";
//number ,string 
let num = 123;
let bool = true;
//function
function ad(a, b) {
    return a + b;
}
console.log(ad(2, 3));
//array
let arr = [1, 2, 3, 4];
for (let m of arr) {
    console.log(m);
}
//object
let obj = {
    name: "john",
    age: 30
};
console.log(obj);
//union type
let id;
id = 123;
id = "abcd";
console.log(id);
//class
class person {
    name;
    constructor(na) {
        this.name = na;
    }
    green() {
        console.log("hello" + this.name);
    }
}
let p1 = new person("kumar");
p1.green();
let s1 = {
    name: "ravi",
    age: 20
};
console.log(s1);
//enum function
var payment;
(function (payment) {
    payment[payment["paid"] = 0] = "paid";
    payment[payment["unpaid"] = 1] = "unpaid";
    payment[payment["failed"] = 2] = "failed";
})(payment || (payment = {}));
function checkstatus(status) {
    if (status == payment.paid) {
        console.log("payment is successful");
    }
}
checkstatus(payment.paid);
var Day;
(function (Day) {
    Day[Day["SUNDAY"] = 0] = "SUNDAY";
    Day[Day["MONDAY"] = 1] = "MONDAY";
    Day[Day["TUESDAY"] = 2] = "TUESDAY";
    Day[Day["WEDNESDAY"] = 3] = "WEDNESDAY";
    Day[Day["THURSDAY"] = 4] = "THURSDAY";
    Day[Day["FRIDAY"] = 5] = "FRIDAY";
    Day[Day["SATURDAY"] = 6] = "SATURDAY";
})(Day || (Day = {}));
function checkDay(today) {
    if (today === Day.TUESDAY) {
        console.log("Today is Tuesday");
    }
}
checkDay(Day.TUESDAY);
//enum 
// to define a set of name 
var direction;
(function (direction) {
    direction[direction["up"] = 1] = "up";
})(direction || (direction = {}));
let move = direction.up;
console.log(move);
