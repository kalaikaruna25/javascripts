
//method overriding
class Animal {
    sound() {
        console.log("Animal sound");
    }
}

class Dog extends Animal {
    sound() {
        super.sound();   // parent method
        console.log("Dog barks");
    }
}

let d = new Dog();
d.sound();


//method overloading

class MathOperation {

    add(a, b, c) {

        if (c !== undefined) {
            console.log("Addition of 3 numbers:", a + b + c);
        }
        else {
            console.log("Addition of 2 numbers:", a + b);
        }
    }
}

let obj = new MathOperation();

obj.add(10, 20);
obj.add(10, 20, 30);