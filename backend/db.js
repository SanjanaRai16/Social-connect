import mongoose from "mongoose";
 const mongoConnection=async()=>{
    try{
        const mongo_url=process.env.mongo_url;
        await mongoose.connect(mongo_url)
        console.log("Connected to MongoDB");
    }catch(error){
        console.log("Error connecting to MongoDB");
    }
 }
 export default mongoConnection;