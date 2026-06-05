export class logger{

    static getTime(){
        return new Date().toLocaleString();
    }
    static info(message){
        console.log(`[INFO] [${this.getTime()}] ${message}`);
    }
    static error(message){
        console.log(`[ERROR] [${this.getTime()}] ${message}`);
    }
    static warn(message){
        console.log(`[WARN] [${this.getTime()}] ${message}`);
    }
    
}