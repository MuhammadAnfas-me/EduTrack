import "dotenv/config"
import app from "./app.js"
import { prisma } from "./config/prisma.js";
import connectMongoDb from "./config/mongodb.js";

const PORT = process.env.PORT || 5000;

const startServer = async()=>{
    try {
        await prisma.$connect();

        console.log("PostgreSQL connected successfully")
        await connectMongoDb()

        
        app.listen(PORT, ()=>{
            console.log(`EduTrack server running on port ${PORT}`)
        })
    } catch (error) {
        console.error("Failed to start server:", error)
        process.exit(1);
    }
}

startServer()

