interface User {
    readonly dbId: number,
    email : string,
    userId: number,
    googleID?: string,
    // startTrail: () => string
    // another way to create
    startTrail(): string,
    getCoupon(couponname: string, value: number):  number
}

// when we want to add githubToken
interface User {
    githubToken: string
}

// const shalu: User = { dbId:107 ,email: "shalu@gamil.com", userId:114,
//     githubToken: "shalu",
//     startTrail: () => {
//         return "tail started"
//     },
//     getCoupon: (name: "discount", off: 10) => {
//         return 45
//     }
// }

interface Admin extends User {
    role: "admin" | "ta" | "learner"
}

const shalu: Admin = { dbId:107 ,email: "shalu@gamil.com", userId:114,
    githubToken: "shalu",
    role: "admin",
    startTrail: () => {
        return "tail started"
    },
    getCoupon: (name: "discount", off: 10) => {
        return 45
    }
}

shalu.email = "s@gamil.com"
// shalu.dbId = 45 // it gives error

// difference between type and interface in typescript

// interface ➜ can be reopened or extended later.

// type alias ➜ cannot be changed once created.
