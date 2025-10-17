// The full name of enum in TypeScript is enumeration.
var SeatChoice;
(function (SeatChoice) {
    SeatChoice[SeatChoice["aisle"] = 0] = "aisle";
    SeatChoice[SeatChoice["middle"] = 1] = "middle";
    SeatChoice[SeatChoice["Windows"] = 2] = "Windows";
    SeatChoice[SeatChoice["fourth"] = 3] = "fourth"; // by default iski value  (enum member) SeatChoice.fourth = 3
})(SeatChoice || (SeatChoice = {}));
// but is you want to change so you can change its value
// but in case of string we required to gives value otherwise its gives error
// example
// enum hii {
//     abc = "apple",
//     hello,  // here it gives error because string does not change by default
//     ghar
// }
var hii;
(function (hii) {
    hii["abc"] = "apple";
    hii["hello"] = "mango";
    hii["ghar"] = "sukoon";
    hii[hii["def"] = 45] = "def";
})(hii || (hii = {}));
var SeatChoices;
(function (SeatChoices) {
    SeatChoices[SeatChoices["aisle"] = 10] = "aisle";
    SeatChoices[SeatChoices["middle"] = 22] = "middle";
    SeatChoices[SeatChoices["Windows"] = 42] = "Windows";
    SeatChoices[SeatChoices["third"] = 43] = "third";
    SeatChoices[SeatChoices["fourth"] = 36] = "fourth";
    SeatChoices[SeatChoices["fifth"] = 37] = "fifth";
})(SeatChoices || (SeatChoices = {}));
var hcSeat = SeatChoices.aisle;
