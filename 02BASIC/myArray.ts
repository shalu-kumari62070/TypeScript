// Two syntax to declare array in typescript

const superHeros:string[] = []
const heroPower : number[] = []
// another way
const power : Array<number> = []

type User = {
    name : string
    isActive: boolean
}

const allUSers: User[] = []

allUSers.push({name: "", isActive: true})

const MLModels: number[][] = [
    [255, 255, 255],
    []
]


superHeros.push("spiderman")
heroPower.push(45)