// Note:- we prefer to use union in the place of any
let score: number | string | boolean = 33

score = 44

score = "55"

type User = {
    name: string,
    id: number
}

type Admin = {
    username: string,
    id: number
}

let shalu: User | Admin = {name: "shalu", id:789}

shalu = {username: "rajput", id: 25}

function getDbID(id: number | string){
    // making some API calls
    console.log(`DB id is : ${id}`)
}

getDbID(4)
getDbID("5")

// it gives error
// function getDbIDs(id: number | string){
//     id.toLowerCase()
// }
//   Property 'toLowerCase' does not exist on type 'string | number'.
//   Property 'toLowerCase' does not exist on type 'number'.

// use another way
function getDbIDs(id: number | string){
    if(typeof id === "string"){
        id.toLowerCase()
    }
}

// array

const data1 : number[] = [1, 2, 5, 42] 
const data2 : string[] = ["45", "22"]
const data3 : (string | number | boolean)[] = [45, "hello", 55, true]

let pi:3.14 = 3.14
// pi = 3.145  // Type '3.145' is not assignable to type '3.14'

let seatAllotment: "aisle" | "middle" | "window"

seatAllotment = "middle"
// seatAllotment = "crew" it gives error means we cannot over write
