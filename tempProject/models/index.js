import "dotenv/config";
import mongoose from "mongoose";


async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_DB_URL).then((res) => {
            console.log("connected lets gooo...!");
        })
    } catch (error) {
        console.log(error);
    }
}

export { connectDB };

