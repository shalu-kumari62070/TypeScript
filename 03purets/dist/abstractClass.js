"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class TakePhoto {
    cameraMode;
    filter;
    constructor(cameraMode, filter) {
        this.cameraMode = cameraMode;
        this.filter = filter;
    }
    getReelTime() {
        return 8;
    }
}
// const shalu = new TakePhoto("yes","nice") //it gives error because we cannot create object of abstract class
class Instagram extends TakePhoto {
    cameraMode;
    filter;
    constructor(cameraMode, filter) {
        super(cameraMode, filter);
        this.cameraMode = cameraMode;
        this.filter = filter;
    }
    getSepia() {
        console.log("hello");
    }
}
const shalu = new Instagram("yes", "nice");
shalu.getReelTime();
