
//inheritance

// class Animal {
//     sound() {
//         console.log("Animal sound");
//     }
// }

// class Cat extends Animal {
//     meow() {
//         console.log("Cat meows");
//     }
// }

// let c = new Cat();
// c.sound(); // inherited
// c.meow();  // own method

// super keyword in inheritance
class Animal {
    sound() {
        console.log("Animal makes sound");
    }
}

class Dog extends Animal {
    sound() {
        super.sound(); // parent method
        console.log("Dog barks");
    }
}

let d = new Dog();
d.sound();