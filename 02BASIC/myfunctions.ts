// Syntax
// function functionName(parameter1: type, parameter2: type): returnType {
//          function body
//   return value;
// }

function addTwo(num: number):number{
    return num + 2
}

function getUpper(val: string){
    return val.toUpperCase();
}

function signUpUser(name: string, email: string, password: number, isPaid: boolean){

}

let loginUser = (name: string, email: string, password: number, isPaid: boolean) => {}

// default value
let loginUsers = (name: string, email: string, password: number, isPaid: boolean=true) => {}


addTwo(5)

getUpper("hello")
getUpper("45")

signUpUser("shalu", "shalu@gamil.com", 45556, false)

loginUser("riya", "riya@gmail.com",85, false)
loginUsers("riya", "riya@gmail.com",85)

// function getValue(myVal: number):string{
//     if(myVal  > 5){
//         return true
//     }
//     return "200 ok"
// } this is union type so we discuss later

const getHello = (a: string):string => {
    return ""
}

const heros = ["thor", "spidrman", "ironman"]

heros.map((hero:string) => {
    return ` hero is  ${hero}`
}) 
// or
// heros.map((hero):string => {
//     return ` hero is  ${hero}`
// }) 
// or?
// heros.map((hero) => {
//     return ` hero is  ${hero}`
// }) 

// heros.map((hero):string => {
//     return 1
// }) // Type 'number' is not assignable to type 'string'

const num = [12, 35, 78]
num.map( (n)=> {return ` no. ${n}`})

function consoleError(errormsg: string): void{
    console.log(errormsg);
}

function handleError(errormsg: string): never{
    throw new Error(errormsg);
}


export {}