
// Class
class Animal {
    sound() {
        console.log("Animal makes sound");
    }
}

//constructor with one variable

class Student {
    constructor(name) {
        this.name = name;
    }

    show() {
        console.log(this.name);
    }
}

let s12 = new Student("Ravi");
s12.show();

// Object creation
let obj = new Animal();

// Method call
obj.sound();

//constructor without this

class Student {
    constructor() {
        console.log("Constructor executed");
    }
}

let s11 = new Student();
//constructor with multpile objects

class Student {
    constructor(name) {
        this.name = name;
    }
}

let ss1 = new Student("Ravi");
let ss2 = new Student("Priya");

console.log(ss1.name);
console.log(ss2.name);

//constructor  with this
class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    display() {
        console.log(this.name, this.age);
    }
}

let s1 = new Student("Ravi", 21);
s1.display();

//encapsulation

class Bank {
    constructor(balance) {
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
        console.log("Balance:", this.balance);
    }
}

let acc = new Bank(1000);
acc.deposit(500);

//inheritance

class Animal {
    eat() {
        console.log("Animal eats");
    }
}

class Dog extends Animal {
    bark() {
        console.log("Dog barks");
    }
}

let d = new Dog();
d.eat();
d.bark();

//polymorphsim

class Animal {
    sound() {
        console.log("Animal sound");
    }
}

class Cat extends Animal {
    sound() {
        console.log("Cat meows");
    }
}

let c = new Cat();
c.sound();

//abstraction

class Car {
    start() {
        this.engine();
        console.log("Car started");
    }

    engine() {
        console.log("Engine running...");
    }
}

let cc = new Car();
cc.start();