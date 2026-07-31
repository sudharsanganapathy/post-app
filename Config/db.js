const mongoose = require("mongoose");

exports.connectDb = async()=>{
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Database Connected");   
}