import mongoose from "mongoose"

const connectToDb = async () => {
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGO_URI)
        console.log("Successfuly connected to mongoDB", connectionInstance.connection.host);
        
    } catch (error) {
        console.log("Failed to connect to mongoose", error);
        process.exit(1)   
    }

}

export {connectToDb}