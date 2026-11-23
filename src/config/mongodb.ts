import mongoose from "mongoose";

export const connectMongoDb = async ():Promise<void> => {
    try {
        
        const mongoURI = process.env.MONGODB_URI;
        
        if(!mongoURI){
            throw new Error("MONGODB_URI is not configured")
        }
        
        await mongoose.connect(mongoURI)
        console.log("Mongodb connected successfully")
    } catch (error) {
        console.error("Mongodb connection failed:", error)
        throw error
    }

}

export default connectMongoDb