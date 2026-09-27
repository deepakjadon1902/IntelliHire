import mongoose from "mongoose";


const connectDB = async () =>{
    const mongoUri = process.env.MONGO_URI?.trim();

    if (!mongoUri) {
        throw new Error("MONGO_URI is missing. Add it to backend/.env before starting the server.");
    }

    if (!mongoUri.startsWith("mongodb://") && !mongoUri.startsWith("mongodb+srv://")) {
        throw new Error("MONGO_URI must start with mongodb:// or mongodb+srv://");
    }

    try{
        await mongoose.connect(mongoUri);
        console.log('mongodb connected');
    }catch(error){
        console.error("MongoDB connection failed:", error.message);
        if (error.message?.includes("querySrv")) {
            console.error("MongoDB DNS lookup failed. Check your internet/VPN/DNS settings, Atlas cluster hostname, and Atlas network access allowlist.");
        }
        throw error;
    }
}

export default connectDB;
