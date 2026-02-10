require("dotenv").config();
const bodyParser = require("body-parser");
const express = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
const cors = require("cors");

const user = require("./routers/user");
    
mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("Connected to DB...");
}),
((err)=>{
    console.log("Something went wrong",err);
})

const app = express();  
const PORT = 5000;

app.use(express.json());
app.use(cors());

app.use(passport.initialize());

app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());


app.use("/api/users",user)


app.get("/",(req,res)=>{
    res.json({message: "All good "})
})

app.listen(PORT,()=>{
    console.log(`Server is Running on Port ${PORT}`);
})