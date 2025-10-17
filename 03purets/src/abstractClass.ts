abstract class TakePhoto {
    constructor(
        public cameraMode: string,
        public filter: string,
    ){}

    abstract getSepia():void
    getReelTime(): number{
        return 8
    }

}

// const shalu = new TakePhoto("yes","nice") //it gives error because we cannot create object of abstract class

class Instagram extends TakePhoto {
    constructor(
        public cameraMode: string,
        public filter: string,
    ){
        super(cameraMode, filter)
    }
    getSepia(): void {
        console.log("hello")
    }
}

const shalu = new Instagram("yes","nice")
shalu.getReelTime()
