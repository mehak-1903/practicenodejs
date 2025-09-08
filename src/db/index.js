import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    // const uri = "mongodb://novafoxnova_db_user:mehak123ss@mehak.kta6u94.mongodb.net/myapp?retryWrites=true&w=majority"
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`\n MongoDB Connected !! DB Host: ${connectionInstance.connection.host}`)
    } catch(error){
        console.log(`MongoDB Connection error`, error);
        process.exit(1)
    }
}

export default connectDB;
