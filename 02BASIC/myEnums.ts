// The full name of enum in TypeScript is enumeration.
enum SeatChoose {
    aisle,  // by default iski value  (enum member) SeatChoice.aisle = 0
    middle, // by default iski value (enum member) SeatChoice.middle = 1
    Windows, // by default iski value (enum member) SeatChoice.Windows = 2
    fourth  // by default iski value  (enum member) SeatChoice.fourth = 3
}
// but is you want to change so you can change its value
// but in case of string we required to gives value otherwise its gives error
// example
// enum hii {
//     abc = "apple",
//     hello,  // here it gives error because string does not change by default
//     ghar
// }

enum example {
    abc = "apple",
    hello = "mango",
    ghar = "sukoon",
    def = 45
}

enum likechoose {
    aisle = 10,  
    middle = 22,  // Note = yaha by default jab humne aisel ki value 10 di to baki rest ki value 11, 12, 13, 14 ho jati lekin humne change kar diya
    Windows = 42,
    third,
    fourth = 36,
    fifth
}

const choose = likechoose.aisle;



