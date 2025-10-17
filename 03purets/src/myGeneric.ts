const score: Array<number> = []
const names: Array<string> = []

function identityOne(val: boolean | number): boolean |number {
    return val
}

function identityTwo(val: any): any {
    return val
}

function identityThree<Type>(val: Type): Type {
    return val
}

identityThree("shlau")

// or
function identityFour<T>(val: T): T {
    return val
}

interface Bootle {
    brand: string,
    type: string,
    time: number,
}

// With generics
function identity<T,>(value: T): T {
  return value;
}

// Usage:
let str = identity<string>("Hello"); // T is string
let num = identity<number>(123);     // T is number

function Num<T>(products: T[]): T | undefined  {
    const myindex = 5
    return products[myindex]
}

// now i conver this function into arrow function

const Nums = <T>(products: T[]): T | undefined  => {
    return products[5]
}

function another<T,w, s>(val1: T, val2: w, val3: s):object{
    return{
        val1,
        val2,
        val3
    }
}

another(4, "hello", "7")

function anotherfun<T,w, s extends number>(val1: T, val2: w, val3: s):object{
    return{
        val1,
        val2,
        val3
    }
}

anotherfun(7, 8, 56)
// anotherfun(5, "44", "7") // "7" Argument of type 'string' is not assignable to parameter of type 'number'
anotherfun(5, "44", 7)

interface Database {
    connection: string,
    username: string,
    password: string
}

const fun = <T, u extends Database>(val1: T, val2: u): object => {
    return{
        val1,
        val2
    }
}

fun(8, { connection: "hello", username: "shalu", password: "shalu123"})

interface Quiz {
    name: string,
    type: string
}

interface Course {
    name: string,
    author:string,
    subject: string
}

class Sellable <T> {
    public cart: T[] = []
    
    addToCart(products: T){
        this.cart.push(products)
    }
}