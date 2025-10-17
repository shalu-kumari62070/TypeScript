// const User = {
//     name: "shalu",
//     email: "shalu@gmail.com",
//     isActicve: true
// }

// function createUser({ name, isPaid }: { name: string; isPaid: boolean }): { name: string; isPaid: boolean } {
//   return { name, isPaid };
// }

// const a = createUser({ name: "shalu", isPaid: true });

// function createCourse():{ name: string; price: number}{
//     return {name: "typescript", price:499}
// }

// createCourse()

// Type Aliases = it’s common to want to use the same type more than once and refer to it by a single name.
// note:- type is a keyword in typescript
 type User ={
    name:string,
    email: string,
    isActive: boolean
}

function createUser(user: User): User{
    return {name:"", email:"", isActive: true}
}

createUser({name:"", email:"", isActive: true})

type Employee = {
    readonly _id: string
    name:string
    email: string
    isActive: boolean
    creditCardDetails?: number
}

// note:-The ? makes a property optional it means that property may or may not be present in the object.

let myEmployee: Employee = {
    _id: "456",
    name: "s",
    email: "s@gamil.com",
    isActive: true
}

type cardNumber = {
    cardnumber: string
}

type cardDate = {
    carddate: string
}

type cardDetails = cardNumber & cardDate & {
    cvv: number
}

myEmployee.email = "sh@gamil.com"
// myEmployee._id = "789"  //Cannot assign to '_id' because it is a read-only property.


export {}