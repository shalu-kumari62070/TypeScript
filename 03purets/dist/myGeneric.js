"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const score = [];
const names = [];
function identityOne(val) {
    return val;
}
function identityTwo(val) {
    return val;
}
function identityThree(val) {
    return val;
}
identityThree("shlau");
// or
function identityFour(val) {
    return val;
}
// With generics
function identity(value) {
    return value;
}
// Usage:
let str = identity("Hello"); // T is string
let num = identity(123); // T is number
function Num(products) {
    const myindex = 5;
    return products[myindex];
}
// now i conver this function into arrow function
const Nums = (products) => {
    return products[5];
};
function another(val1, val2, val3) {
    return {
        val1,
        val2,
        val3
    };
}
another(4, "hello", "7");
function anotherfun(val1, val2, val3) {
    return {
        val1,
        val2,
        val3
    };
}
anotherfun(7, 8, 56);
// anotherfun(5, "44", "7") // "7" Argument of type 'string' is not assignable to parameter of type 'number'
anotherfun(5, "44", 7);
const fun = (val1, val2) => {
    return {
        val1,
        val2
    };
};
fun(8, { connection: "hello", username: "shalu", password: "shalu123" });
class Sellable {
    cart = [];
    addToCart(products) {
        this.cart.push(products);
    }
}
