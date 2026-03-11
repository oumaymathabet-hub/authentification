console.clear();
const express =require("express");
const connectDB=require('./config/dbconnect');
const { cloneElement } = require("react");
const app = express();

require("dotenv").config();

connectDB();

app.use(express.json());
app.use("/user",require("./routes/user"));




const PORT = process.env.PORT;

app.listen(PORT, (err)=> err ? console.log(err):console.log("server is running on $ {PORT}"));

