const express = require("express");
const app = express();

require("dotenv").config();
const { connectDb } = require("./Config/db");
const postRoute = require("./Routes/postRouter");
const userRoute = require("./Routes/userRouter");
const errorHandler = require("./Middleware/errorHandler");
connectDb();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/postapi", postRoute);
app.use("/userapi", userRoute);

app.get("/",(req, res)=>{
    res.send("Hello Post App!");
});

app.use(errorHandler);

app.listen(process.env.PORT, (err)=>{
    if(err) throw err;
    console.log(`Server is Running on Port ${process.env.PORT}`);
})