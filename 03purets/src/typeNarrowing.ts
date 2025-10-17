// 🔹 What is Type Narrowing?

// Type Narrowing means —
// 👉 telling TypeScript exactly which type a value has at a certain point in your code.

// When a variable can have multiple types, TypeScript doesn’t know which one it is right now.
// So we “narrow down” the type using conditions like typeof, in, instanceof, etc.


function detectType(val: number | string ) {
    if(typeof val === "string"){
        return val.toLowerCase()
    }
    return val + 8
}

function provideID(id: string | null){
    if(!id){
        console.log("please provide id")
        return
    }
    return id.toLowerCase()
}

// The in operator in narrowing
interface User {
    name: string,
    email: string
}

interface Admin {
    name: string,
    email: string,
    isAdmin: boolean
}

function isAdmin(account: User | Admin){
    if("isAdmin" in account){
        return account.isAdmin
    }
}

type a = { name: string };
type b = { name: string; role: string };

function greet(person: a | b) {
  if ("role" in person) {
    console.log("Hello Admin:", person.role);
  } else {
    console.log("Hello User:", person.name);
  }
}

// instanceof and type predicates
// 1. instanceof Operator
// instanceof is used to check if an object was created from a specific class.

function logValue(x: Date | string ){
    if(x instanceof Date){
        console.log(x.toUTCString())
    } else {
        console.log(x.toUpperCase())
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

function makeSound(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    animal.bark(); // ✅ TypeScript knows it's a Dog
  } else {
    animal.meow(); // ✅ TypeScript knows it's a Cat
  }
}

// 🔹 2. Type Predicates
// Type Predicate is a custom check that you create to tell TypeScript what type something is.

type Bird = { fly: () => void };
type Fish = { swim: () => void };

function isFish(pet: Bird | Fish): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

function getFood(pet: Fish | Bird) {
    if(isFish(pet)) {
        pet
        return "fish food"
    } else {
        pet 
        return "bird food"
    }
}


// Discriminated Union and Exhaustiveness checking with never

interface Circle {
    kind: "circle",
    radius: number
}

interface Square {
    kind: "square"
    side: number
}

interface Rectangle {
    kind: "rectangle",
    length: number,
    width: number
}

type Shape = Circle | Square | Rectangle

function getTrueShape(shape: Shape){
    if(shape.kind=== "circle"){
        return  Math.PI * shape.radius ** 2
    }
    // return shape.side * shape.side
}

function getArea(shape: Shape){
    switch(shape.kind){
        case "circle":
            return Math.PI * shape.radius ** 2
        case "square" :
            return shape.side * shape.side
        case "rectangle":
            return shape.length * shape.width
        default:
            const _defaultforShape: never = shape
                return _defaultforShape
    }
}