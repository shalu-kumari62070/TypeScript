"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addTwo(num) {
    return num + 2;
}
function getUpper(val) {
    return val.toUpperCase();
}
function signUpUser(name, email, password, isPaid) {
}
var loginUser = function (name, email, password, isPaid) { };
// default value
var loginUsers = function (name, email, password, isPaid) {
    if (isPaid === void 0) { isPaid = true; }
};
addTwo(5);
getUpper("hello");
getUpper("45");
signUpUser("shalu", "shalu@gamil.com", 45556, false);
loginUser("riya", "riya@gmail.com", 85, false);
loginUsers("riya", "riya@gmail.com", 85);
