"use strict";
// 🔹 What is Type Narrowing?
Object.defineProperty(exports, "__esModule", { value: true });
// Type Narrowing means —
// 👉 telling TypeScript exactly which type a value has at a certain point in your code.
// When a variable can have multiple types, TypeScript doesn’t know which one it is right now.
// So we “narrow down” the type using conditions like typeof, in, instanceof, etc.
function detectType(val) {
    if (typeof val === "string") {
        return val.toLowerCase();
    }
    return val + 8;
}
function provideID(id) {
    if (!id) {
        console.log("please provide id");
        return;
    }
    return id.toLowerCase();
}
function isAdmin(account) {
    if ("isAdmin" in account) {
        return account.isAdmin;
    }
}
function greet(person) {
    if ("role" in person) {
        console.log("Hello Admin:", person.role);
    }
    else {
        console.log("Hello User:", person.name);
    }
}
// instanceof and type predicates
// 1. instanceof Operator
// instanceof is used to check if an object was created from a specific class.
function logValue(x) {
    if (x instanceof Date) {
        console.log(x.toUTCString());
    }
    else {
        console.log(x.toUpperCase());
    }
}
class Dog {
    bark() {
        console.log("Woof!");
    }
}
class Cat {
    meow() {
        console.log("Meow!");
    }
}
function makeSound(animal) {
    if (animal instanceof Dog) {
        animal.bark(); // ✅ TypeScript knows it's a Dog
    }
    else {
        animal.meow(); // ✅ TypeScript knows it's a Cat
    }
}
function isFish(pet) {
    return pet.swim !== undefined;
}
function getFood(pet) {
    if (isFish(pet)) {
        pet;
        return "fish food";
    }
    else {
        pet;
        return "bird food";
    }
}
function getTrueShape(shape) {
    if (shape.kind === "circle") {
        return Math.PI * shape.radius ** 2;
    }
    // return shape.side * shape.side
}
function getArea(shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "square":
            return shape.side * shape.side;
        case "rectangle":
            return shape.length * shape.width;
        default:
            const _defaultforShape = shape;
            return _defaultforShape;
    }
}
