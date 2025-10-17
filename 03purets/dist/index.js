"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("typescript is here");
console.log("typescript is amazing");
// now i learn classes
class User {
    email;
    name;
    // city: string  // Property 'city' has no initializer and is not definitely assigned in the constructor.
    // to solve this problem we initalixe city because we dont want to passs in constructor
    City = "";
    num = 45;
    country = "India";
    constructor(email, name) {
        this.email = email,
            this.name = name;
    }
}
// const Shalu = new User(email:"sh@gmail.com", name: "shalu") it gives error
const Shalu = new User("sh@gmail.com", "shalu");
// Shalu.City = "lucknow" we cannot change because city is readonly
Shalu.num = 100;
// now I learn private and public
class employee {
    name;
    address;
    emplyeeid = 22;
    eamil = "";
    // #phonenumber : number = 123467891
    // # means private in javascript world because in javascript private keyword is not available but in typescript private is available so we prefer to use private in typescript world
    phonenumber = 123467891;
    constructor(name, address) {
        this.name = name;
        this.address = address;
    }
}
const user = new employee("Ram", "lucknow");
// NOTE =  in production level we don't write like this type of class we wrtie in professional way
class office {
    email;
    name;
    userID;
    _courseCount = 1;
    num = 5;
    city = "Jaipur";
    constructor(email, name, userID) {
        this.email = email;
        this.name = name;
        this.userID = userID;
    }
    // here I know private method
    deleteToken() {
        console.log("Token deleted");
    }
    // now I learn getters and setters
    get getAppleEmail() {
        return `apple ${this.email}`;
    }
    get courseCount() {
        return this._courseCount;
    }
    set courseCount(courseNum) {
        if (courseNum <= 1) {
            throw new Error("Courese count should be more than 1");
        }
        this._courseCount = courseNum;
    }
}
// now we know about Protected
// there is only difference betweeb protected and private is-
// private cannot be acces outside of the class
// but protected can be access outside of the class like in child class
// example=
class hello extends office {
    isfine = true;
    changenum() {
        // this._courseCount = 4 Property '_courseCount' is private and only accessible within class 'office'.
        this.num = 20; // it is accessible beacause num is protected
    }
}
const work = new office("sk@gamil.com", "rajput", 123);
