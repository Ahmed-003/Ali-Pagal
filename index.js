import express from "express";
import mongoose from "mongoose";
import { userModel } from "./model/userSchema.js";
import chalk from "chalk";

const app = express();
const PORT = 5000;
app.use(express.json())

const MONGODB_URI = "mongodb+srv://admin:admin@cluster0.2b1v4xh.mongodb.net/";

mongoose.connect(MONGODB_URI).then(()=>{
    console.log(chalk.green("mongo agaya vsdk sex"));
}).catch((err)=>{
    console.log(chalk.bgCyan("mongo no sex"));
})


//users api
app.get('/api/getusers' , async (req , res)=>{
   const getData = await userModel.find();
   
   res.json({
    messege:"get user data sexxsex",
    getData,
   })
});

app.post('/api/createusers' , async (req , res)=>{

    const {name , email , password} = req.body

    if(!name || !email || !password){
        res.json({
            messege: "required fields are missing ",
            status : false,
        })
    }else {

    }

    const userObj = {
        name,
        email,
        password,
    };


    // create user on database 

    const createData = await userModel.create(userObj);

    res.json({
        message: "user create sexxxxx",
        data: createData,
    })

    
});



app.put('/api/updateusers' , async (req , res)=>{

    const body = req.body;
    const updateData = await userModel.findByIdAndUpdate(
        '68c4a47ac0d9f0ba942254d9' ,
         body
    );

    res.json({
        message: "user updated",
        updateData,
    })

    res.send(`user update success`);
});





app.delete('/api/deleteusers/:id' , async (req , res)=>{

    const params = req.params.id;

    const deleteData = await userModel.findByIdAndDelete(
        params
    );

    res.json({
        messege: "user delete hogaya vsdk"
    })

});


app.get('/' , (req , res)=>{
    res.send("server is running now...");
});

app.listen(PORT,()=>{
    console.log(`server is running on your host ${PORT}`)
})