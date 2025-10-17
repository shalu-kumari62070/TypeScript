const user: (string | number)[] = ["hc", 45]

let user12: [string, number, boolean]
// NOTE = IN CASE OF TUPLE ORDER MATTERS and tuple is helpful in API CALL
// user12 = [45, "HELLO", true] here it gives error because order is not match 
user12 =["hc", 45, true]

let rgb: [number, number, number] =[255, 45, 333]

// let rgb: [number, number, number] =[255, 45, 333, 0.5] it givers error
let RGB : [number, number, number, number] =[255, 45, 333, 0.5]

type User = [number, string]

const newUser: User = [456, "hii"]

newUser[1] = "hello"  // this is fine but here we overwrite 
// newUser.push(true)  // Argument of type 'boolean' is not assignable to parameter of type 'string | number'


export {}